const express = require('express');
const multer = require('multer');
const { Op } = require('sequelize');
const {
  sequelize,
  Product,
  ProductCategory,
  Competition,
  Training,
  Notice,
  Transaction,
  Order,
  OrderItem,
  Payment,
  Registration,
  Division,
  MatchType,
  CompetitionLevel,
  Attendance,
} = require('../models');
const { requireMember } = require('../middleware/auth');
const { isConfigured, uploadBuffer } = require('../services/cloudinaryUpload');
const { matchPermissionForCompetition } = require('../rbac/catalog');
const { memberHasPermission } = require('../services/rbacService');
const { loadClubStatus } = require('../services/clubStatus');
const { loadBranding } = require('../services/branding');
const { decorateCategories } = require('../services/productCategoryService');
const { listPointHistory } = require('../services/pointLedger');
const { parseClubQrPayload, assertWithinClub } = require('../domain/attendance');
const { loadClubLocation } = require('../services/clubGate');
const { filterNoticesForAudience } = require('../domain/notices');
const { publicCompetitionWhere, notPastCompetitionWhere, haltIfNotPublic, competitionLookupInclude, findCompetitionByRef, resolveCompetitionStatus, isBeforeRegistrationClose } = require('../domain/competitions');
const { clubDateKey, clubYearMonth, clubMonthRange } = require('../domain/club');
const { chargeableFee } = require('../domain/fees');
const {
  ensurePersonCategories,
  serializePersonCategory,
  eligiblePersonCategories,
  assertEligibleCategory,
  filterCompetitionDivisionIds,
} = require('../domain/personCategories');
const competitionIncludes = competitionLookupInclude({ MatchType, CompetitionLevel });
const { checkIn, checkOut, openSession, serializeSession, listPresentToday } = require('../services/attendanceService');
const {
  serializeMember,
  serializeProduct,
  serializeCompetition,
  competitionMatchTypeIds,
  effectiveCompetitionSquads,
  resolveSquadLabel,
  withSquadOccupancy,
  squadRegistrationCountMap,
  squadCapacityForLabel,
  serializeRegistration,
  serializeTraining,
  serializePresentMember,
  serializeNotice,
  serializeAttendance,
  formatDate,
  formatTime,
} = require('../utils/helpers');
const {
  createWalletOrder,
  createMostCheckout,
  confirmMostCallback,
  refreshMemberPendingOrders,
  cancelPendingOrder,
  loadOrderBundle,
  serializeOrder,
} = require('../services/orderCheckout');

async function loadCompetitionDivisions(competition) {
  const ids = filterCompetitionDivisionIds(competition, competition.divisionIds || []);
  if (!ids.length) return [];
  return Division.findAll({ where: { id: ids } });
}

async function loadCompetitionMatchTypes(competition) {
  const ids = competitionMatchTypeIds(competition);
  if (!ids.length) return [];
  const rows = await MatchType.findAll({ where: { id: ids } });
  const order = new Map(ids.map((id, i) => [id, i]));
  return rows
    .sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99))
    .map((type) => ({ id: type.id, name: type.name, comment: type.comment }));
}

async function serializeCompetitionForMember(competition, req, memberId, extra = {}) {
  const [divisions, matchTypes, joined, registration, squadCounts] = await Promise.all([
    loadCompetitionDivisions(competition),
    extra.matchTypes ? Promise.resolve(extra.matchTypes) : loadCompetitionMatchTypes(competition),
    extra.joined ?? Registration.count({
      where: { competitionId: competition.id, status: { [Op.ne]: 'cancelled' } },
    }),
    memberId
      ? Registration.findOne({
          where: { memberId, competitionId: competition.id, status: { [Op.ne]: 'cancelled' } },
          include: [Division],
        })
      : null,
    extra.squadCounts || squadRegistrationCountMap(competition.id),
  ]);
  const requiredPermission = matchPermissionForCompetition(competition);
  const catalog = extra.personCategories || await ensurePersonCategories();
  const personCategories = catalog.map(serializePersonCategory);
  const eligible = extra.eligibleCategories
    || eligiblePersonCategories(catalog, extra.member || req.member, competition.eventDate).map((row) => row.name);
  return serializeCompetition(competition, req, {
    ...extra,
    joined,
    matchTypes,
    member: req.member,
    registered: Boolean(registration),
    registration,
    requiredPermission,
    canRegister: Boolean(registration) || memberHasPermission(req.member, requiredPermission),
    personCategories,
    eligibleCategories: eligible,
    squads: withSquadOccupancy(effectiveCompetitionSquads(competition), squadCounts),
    divisions: divisions.map((d) => ({
      id: d.id,
      abbreviation: d.abbreviation,
      name: d.name,
      description: d.description,
    })),
  });
}

function validatePersonCategoryChoice(competition, member, category, divisionId, catalog) {
  try {
    assertEligibleCategory(competition, member, category, {
      divisionId,
      categories: catalog,
      matchDate: competition.eventDate,
    });
    return null;
  } catch (error) {
    return error;
  }
}

async function assertSquadNotFull(competition, squadLabel, { excludeRegistrationId } = {}) {
  const capacity = squadCapacityForLabel(competition, squadLabel);
  if (!capacity) return null;
  const where = {
    competitionId: competition.id,
    status: { [Op.ne]: 'cancelled' },
    squadLabel: { [Op.iLike]: String(squadLabel || '').trim() },
  };
  if (excludeRegistrationId) where.id = { [Op.ne]: excludeRegistrationId };
  const count = await Registration.count({ where });
  if (count >= capacity) {
    return { status: 400, message: `${squadLabel} скуад дүүрсэн.` };
  }
  return null;
}

function buildPaymentReference(competition, division, squadLabel, seq) {
  const year = competition.eventDate
    ? new Date(competition.eventDate).getFullYear()
    : new Date().getFullYear();
  const abbr = division?.abbreviation || 'GEN';
  const sq = (squadLabel || 'NA').replace(/\s+/g, '');
  return `${year}-${abbr}-${sq}-${String(seq).padStart(3, '0')}`;
}

const router = express.Router();
router.use((req, res, next) => {
  if (req.path.startsWith('/parent')) return next();
  if (req.method === 'GET' && req.path === '/branding') return next();
  if (req.method === 'GET' && /^\/competitions\/[^/]+\/leaderboard$/.test(req.path)) return next();
  return requireMember(req, res, next);
});

router.get('/branding', async (req, res) => {
  res.json({ branding: await loadBranding(req) });
});

router.get('/home', async (req, res) => {
  const [club, open] = await Promise.all([loadClubStatus(), openSession(req.member.id)]);
  const competitions = await Competition.findAll({
    where: { ...publicCompetitionWhere(), ...notPastCompetitionWhere() },
    order: [['eventDate', 'ASC']],
    limit: 3,
  });
  const trainings = await Training.findAll({ order: [['eventDate', 'ASC']], limit: 3 });
  const notices = filterNoticesForAudience(
    await Notice.findAll({
      where: { published: true },
      order: [['createdAt', 'DESC']],
      limit: 50,
    }),
    { memberId: req.member.id, typeIds: [req.member.memberTypeId] }
  ).slice(0, 10);
  const counts = await Registration.findAll({
    attributes: ['competitionId', [sequelize.fn('COUNT', sequelize.col('id')), 'joined']],
    where: { status: { [Op.ne]: 'cancelled' } },
    group: ['competitionId'],
    raw: true,
  });
  const map = Object.fromEntries(counts.map((c) => [c.competitionId, Number(c.joined)]));

  const matchTypes = await MatchType.findAll({ order: [['name', 'ASC']] });
  res.json({
    member: serializeMember(req.member, req, { matchTypes }),
    club,
    competitions: await Promise.all(
      competitions.map((c) =>
        serializeCompetitionForMember(c, req, req.member.id, { joined: map[c.id] || 0 })
      )
    ),
    trainings: trainings.map((t) => serializeTraining(t, req)),
    notices: notices.map(serializeNotice),
    unreadNotices: notices.length,
    present: Boolean(open),
  });
});

router.get('/products', async (req, res) => {
  const [products, categories] = await Promise.all([
    Product.findAll({ order: [['sortOrder', 'ASC'], ['createdAt', 'DESC']] }),
    ProductCategory.findAll({ order: [['sortOrder', 'ASC'], ['createdAt', 'ASC']] }),
  ]);
  res.json({
    products: products.map((p) => serializeProduct(p, req)),
    categories: decorateCategories(categories),
  });
});

router.get('/trainings', async (req, res) => {
  const trainings = await Training.findAll({ order: [['eventDate', 'ASC']] });
  res.json({ trainings: trainings.map((t) => serializeTraining(t, req)) });
});

router.get('/competitions', async (req, res) => {
  const competitions = await Competition.findAll({
    where: publicCompetitionWhere(),
    include: competitionIncludes,
    order: [['eventDate', 'ASC']],
  });
  const counts = await Registration.findAll({
    attributes: ['competitionId', [sequelize.fn('COUNT', sequelize.col('id')), 'joined']],
    where: { status: { [Op.ne]: 'cancelled' } },
    group: ['competitionId'],
    raw: true,
  });
  const map = Object.fromEntries(counts.map((c) => [c.competitionId, Number(c.joined)]));
  res.json({
    competitions: await Promise.all(
      competitions.map((c) =>
        serializeCompetitionForMember(c, req, req.member.id, { joined: map[c.id] || 0 })
      )
    ),
  });
});

router.get('/competitions/:id/leaderboard', async (req, res) => {
  try {
    const competition = await findCompetitionByRef(req.params.id);
    if (!competition) {
      return res.json({
        matchId: null,
        competitionId: req.params.id,
        started: false,
        results: [],
        latest: [],
        updatedAt: new Date().toISOString(),
      });
    }
    if (haltIfNotPublic(competition, res)) return;
    const { getLeaderboardForCompetition } = require('../services/liveLeaderboard');
    res.json(await getLeaderboardForCompetition(competition.id));
  } catch (err) {
    console.error('leaderboard failed', err);
    res.status(500).json({ message: 'Leaderboard ачааллаж чадсангүй.' });
  }
});

router.get('/competitions/:id', async (req, res) => {
  const competition = await findCompetitionByRef(req.params.id, {
    include: competitionIncludes,
  });
  if (haltIfNotPublic(competition, res)) return;
  res.json({
    competition: await serializeCompetitionForMember(competition, req, req.member.id),
  });
});

router.post('/competitions/:id/register', async (req, res) => {
  const competition = await findCompetitionByRef(req.params.id, {
    include: competitionIncludes,
  });
  if (haltIfNotPublic(competition, res)) return;
  if (resolveCompetitionStatus(competition) === 'past') {
    return res.status(400).json({ message: 'Бүртгэл хаагдсан.' });
  }
  const requiredPermission = matchPermissionForCompetition(competition);
  if (!memberHasPermission(req.member, requiredPermission)) {
    return res.status(403).json({ message: 'Таны гишүүнчлэлийн түвшинд энэ тэмцээнд бүртгүүлэх эрхгүй.' });
  }
  const { divisionId, divisionAbbreviation, category, squadLabel, payNow = true } = req.body || {};
  const catalog = await ensurePersonCategories();
  const categoryError = validatePersonCategoryChoice(competition, req.member, category, divisionId, catalog);
  if (categoryError) return res.status(categoryError.status || 400).json({ message: categoryError.message });
  const squadChoice = resolveSquadLabel(competition, squadLabel);
  if (squadChoice.error) return res.status(squadChoice.error.status).json({ message: squadChoice.error.message });
  const resolvedSquadLabel = squadChoice.squadLabel;

  let division = null;
  if (divisionId) {
    division = await Division.findByPk(divisionId);
  }
  if (!division && divisionAbbreviation) {
    division = await Division.findOne({ where: { abbreviation: divisionAbbreviation } });
  }
  if (!division && divisionId && !/^[0-9a-f-]{36}$/i.test(String(divisionId))) {
    division = await Division.findOne({ where: { abbreviation: divisionId } });
  }

  const existing = await Registration.findOne({
    where: {
      memberId: req.member.id,
      competitionId: competition.id,
      status: { [Op.ne]: 'cancelled' },
    },
    include: [Division],
  });
  if (existing) {
    const changingSquad = resolvedSquadLabel
      && String(existing.squadLabel || '').trim().toLowerCase() !== resolvedSquadLabel.toLowerCase();
    const changingDivision = Boolean(division?.id) && String(existing.divisionId || '') !== String(division.id);
    const changingCategory = category !== undefined && String(existing.category || '') !== String(category || '');
    if ((changingSquad || changingDivision || changingCategory) && !isBeforeRegistrationClose(competition)) {
      return res.status(400).json({ message: 'Бүртгэл хаагдсан тул ангилал/скуад өөрчлөх боломжгүй.' });
    }
    if (changingSquad) {
      const full = await assertSquadNotFull(competition, resolvedSquadLabel, { excludeRegistrationId: existing.id });
      if (full) return res.status(full.status).json({ message: full.message });
    }
    const updates = {};
    if (category !== undefined) updates.category = category;
    if (resolvedSquadLabel) updates.squadLabel = resolvedSquadLabel;
    if (division?.id) updates.divisionId = division.id;
    if (Object.keys(updates).length) await existing.update(updates);
    await existing.reload({ include: [Division] });
    if (existing.status === 'confirmed' || existing.status === 'paid') {
      try {
        const { syncCompetitorFromRegistration } = require('../services/competitorService');
        await syncCompetitorFromRegistration(existing.id);
      } catch (err) {
        console.error('Competitor sync after registration update failed', err);
      }
    }
    return res.json({ ok: true, already: true, registration: serializeRegistration(existing) });
  }

  const joined = await Registration.count({
    where: { competitionId: competition.id, status: { [Op.ne]: 'cancelled' } },
  });
  if (joined >= competition.capacity) {
    return res.status(400).json({ message: 'Хүчин чадал дүүрсэн.' });
  }
  const full = await assertSquadNotFull(competition, resolvedSquadLabel);
  if (full) return res.status(full.status).json({ message: full.message });

  const payable = chargeableFee(competition, req.member, { category });
  const shouldPayNow = payNow !== false;
  if (shouldPayNow && req.member.walletBalance < payable) {
    return res.status(400).json({ message: 'Wallet үлдэгдэл хүрэлцэхгүй байна.' });
  }

  const seq = joined + 1;
  const paymentReference = buildPaymentReference(competition, division, resolvedSquadLabel, seq);
  const status = shouldPayNow ? 'confirmed' : 'waitlist';

  let registration;
  await sequelize.transaction(async (t) => {
    if (shouldPayNow && payable > 0) {
      await req.member.decrement('walletBalance', { by: payable, transaction: t });
      await Transaction.create(
        {
          memberId: req.member.id,
          title: competition.title,
          amount: -payable,
          kind: 'fee',
        },
        { transaction: t }
      );
    }
    if (shouldPayNow) {
      await req.member.increment('competitionCount', { by: 1, transaction: t });
    }
    registration = await Registration.create(
      {
        memberId: req.member.id,
        competitionId: competition.id,
        divisionId: division?.id || null,
        category: category || null,
        squadLabel: resolvedSquadLabel,
        status,
        paymentReference,
        quotedFee: payable,
        feePaid: shouldPayNow ? payable : 0,
      },
      { transaction: t }
    );
  });

  await req.member.reload();
  const withIncludes = await Registration.findByPk(registration.id, { include: [Division] });
  if (shouldPayNow || status === 'confirmed') {
    try {
      const { ensureCompetitorFromRegistration } = require('../services/competitorService');
      await ensureCompetitorFromRegistration(registration.id);
    } catch (err) {
      console.error('Competitor auto-import failed', err);
    }
  }
  res.json({
    ok: true,
    member: serializeMember(req.member, req),
    registration: serializeRegistration(withIncludes),
  });
});

router.post('/competitions/:id/register/qpay/confirm', async (req, res) => {
  const competition = await findCompetitionByRef(req.params.id, {
    include: competitionIncludes,
  });
  if (haltIfNotPublic(competition, res)) return;

  const { divisionId, divisionAbbreviation, category, squadLabel } = req.body || {};
  const catalog = await ensurePersonCategories();
  const categoryError = validatePersonCategoryChoice(competition, req.member, category, divisionId, catalog);
  if (categoryError) return res.status(categoryError.status || 400).json({ message: categoryError.message });
  const squadChoice = resolveSquadLabel(competition, squadLabel);
  if (squadChoice.error) return res.status(squadChoice.error.status).json({ message: squadChoice.error.message });
  const resolvedSquadLabel = squadChoice.squadLabel;
  let division = null;
  if (divisionId) {
    division = await Division.findByPk(divisionId);
  }
  if (!division && divisionAbbreviation) {
    division = await Division.findOne({ where: { abbreviation: divisionAbbreviation } });
  }
  if (!division && divisionId && !/^[0-9a-f-]{36}$/i.test(String(divisionId))) {
    division = await Division.findOne({ where: { abbreviation: divisionId } });
  }

  let registration = await Registration.findOne({
    where: {
      memberId: req.member.id,
      competitionId: competition.id,
      status: { [Op.ne]: 'cancelled' },
    },
    include: [Division],
  });

  if (registration?.status === 'confirmed') {
    return res.json({
      ok: true,
      already: true,
      member: serializeMember(req.member, req),
      registration: serializeRegistration(registration),
    });
  }

  if (!registration) {
    const joined = await Registration.count({
      where: { competitionId: competition.id, status: { [Op.ne]: 'cancelled' } },
    });
    if (joined >= competition.capacity) {
      return res.status(400).json({ message: 'Хүчин чадал дүүрсэн.' });
    }
    const full = await assertSquadNotFull(competition, resolvedSquadLabel);
    if (full) return res.status(full.status).json({ message: full.message });
    const paymentReference = buildPaymentReference(competition, division, resolvedSquadLabel, joined + 1);
    const quotedFee = chargeableFee(competition, req.member, { category });
    registration = await Registration.create({
      memberId: req.member.id,
      competitionId: competition.id,
      divisionId: division?.id || null,
      category: category || null,
      squadLabel: resolvedSquadLabel,
      status: 'waitlist',
      paymentReference,
      quotedFee,
      feePaid: 0,
    });
  } else {
    const updates = {};
    if (category !== undefined) updates.category = category;
    if (resolvedSquadLabel) {
      const changingSquad = String(registration.squadLabel || '').trim().toLowerCase() !== resolvedSquadLabel.toLowerCase();
      if (changingSquad) {
        const full = await assertSquadNotFull(competition, resolvedSquadLabel, { excludeRegistrationId: registration.id });
        if (full) return res.status(full.status).json({ message: full.message });
      }
      updates.squadLabel = resolvedSquadLabel;
    }
    if (division?.id) updates.divisionId = division.id;
    if (registration.quotedFee == null) {
      updates.quotedFee = chargeableFee(competition, req.member, {
        category: category || registration.category,
      });
    }
    if (Object.keys(updates).length) await registration.update(updates);
  }

  const payable = chargeableFee(competition, req.member, {
    category: category || registration.category,
    quotedFee: registration.quotedFee,
  });
  await sequelize.transaction(async (t) => {
    await req.member.increment('competitionCount', { by: 1, transaction: t });
    await registration.update(
      { status: 'confirmed', feePaid: payable, quotedFee: payable },
      { transaction: t }
    );
    await Transaction.create(
      {
        memberId: req.member.id,
        title: `${competition.title} (QPay)`,
        amount: -payable,
        kind: 'fee',
      },
      { transaction: t }
    );
  });

  await req.member.reload();
  await registration.reload({ include: [Division] });
  try {
    const { ensureCompetitorFromRegistration } = require('../services/competitorService');
    await ensureCompetitorFromRegistration(registration.id);
  } catch (err) {
    console.error('Competitor auto-import failed', err);
  }
  res.json({
    ok: true,
    member: serializeMember(req.member, req),
    registration: serializeRegistration(registration),
  });
});

router.post('/competitions/:id/register/pay', async (req, res) => {
  const registration = await Registration.findOne({
    where: {
      memberId: req.member.id,
      competitionId: req.params.id,
      status: { [Op.in]: ['waitlist', 'pending'] },
    },
    include: [Division],
  });
  if (!registration) return res.status(404).json({ message: 'Хүлээлгийн бүртгэл олдсонгүй.' });

  const competition = await findCompetitionByRef(req.params.id, {
    include: competitionIncludes,
  });
  if (haltIfNotPublic(competition, res)) return;
  const payable = chargeableFee(competition, req.member, {
    category: registration.category,
    quotedFee: registration.quotedFee,
  });
  if (req.member.walletBalance < payable) {
    return res.status(400).json({ message: 'Wallet үлдэгдэл хүрэлцэхгүй байна.' });
  }

  await sequelize.transaction(async (t) => {
    await req.member.decrement('walletBalance', { by: payable, transaction: t });
    await req.member.increment('competitionCount', { by: 1, transaction: t });
    await registration.update(
      { status: 'confirmed', feePaid: payable, quotedFee: payable },
      { transaction: t }
    );
    await Transaction.create(
      {
        memberId: req.member.id,
        title: competition.title,
        amount: -payable,
        kind: 'fee',
      },
      { transaction: t }
    );
  });

  await req.member.reload();
  await registration.reload({ include: [Division] });
  try {
    const { ensureCompetitorFromRegistration } = require('../services/competitorService');
    await ensureCompetitorFromRegistration(registration.id);
  } catch (err) {
    console.error('Competitor auto-import failed', err);
  }
  res.json({
    ok: true,
    member: serializeMember(req.member, req),
    registration: serializeRegistration(registration),
  });
});

router.post('/competitions/:id/withdraw', async (req, res) => {
  const competition = await findCompetitionByRef(req.params.id, {
    include: competitionIncludes,
  });
  if (haltIfNotPublic(competition, res)) return;
  if (!isBeforeRegistrationClose(competition)) {
    return res.status(400).json({ message: 'Бүртгэл хаагдсан тул цуцлах боломжгүй.' });
  }

  const registration = await Registration.findOne({
    where: {
      memberId: req.member.id,
      competitionId: competition.id,
      status: { [Op.ne]: 'cancelled' },
    },
  });
  if (!registration) {
    return res.status(404).json({ message: 'Бүртгэл олдсонгүй.' });
  }

  const refund = Math.max(0, Math.round(Number(registration.feePaid) || 0));
  const wasConfirmed = registration.status === 'confirmed' || registration.status === 'paid';

  const { removeCompetitorByRegistrationId } = require('../services/competitorService');
  let matchId = null;
  await sequelize.transaction(async (t) => {
    matchId = await removeCompetitorByRegistrationId(registration.id, { transaction: t });
    if (refund > 0) {
      await req.member.increment('walletBalance', { by: refund, transaction: t });
      await Transaction.create(
        {
          memberId: req.member.id,
          title: `${competition.title} буцаалт`,
          amount: refund,
          kind: 'fee',
        },
        { transaction: t },
      );
    }
    if (wasConfirmed && Number(req.member.competitionCount) > 0) {
      await req.member.decrement('competitionCount', { by: 1, transaction: t });
    }
    await registration.update({ status: 'cancelled', feePaid: 0 }, { transaction: t });
  });
  if (matchId) {
    try {
      const { recalculateWholeMatch } = require('../services/resultService');
      await recalculateWholeMatch(matchId);
    } catch (err) {
      console.error('Match recalc after withdraw failed', err);
    }
  }

  await req.member.reload();
  res.json({
    ok: true,
    refunded: refund,
    member: serializeMember(req.member, req),
  });
});

router.get('/wallet', async (req, res) => {
  const transactions = await Transaction.findAll({
    where: { memberId: req.member.id },
    order: [['createdAt', 'DESC']],
  });
  res.json({
    balance: req.member.walletBalance,
    transactions: transactions.map((tx) => ({
      id: tx.id,
      title: tx.title,
      amount: tx.amount,
      kind: tx.kind,
      dateLabel: formatDate(tx.createdAt),
      timeLabel: formatTime(tx.createdAt),
    })),
  });
});

router.post('/wallet/topup', async (req, res) => {
  const amount = Number(req.body?.amount || 0);
  if (amount <= 0) return res.status(400).json({ message: 'Дүн буруу.' });
  await sequelize.transaction(async (t) => {
    await req.member.increment('walletBalance', { by: amount, transaction: t });
    await Transaction.create(
      { memberId: req.member.id, title: 'Wallet цэнэглэл', amount, kind: 'topup' },
      { transaction: t }
    );
  });
  await req.member.reload();
  res.json({ balance: req.member.walletBalance, member: serializeMember(req.member, req) });
});

router.post('/wallet/withdraw', async (req, res) => {
  const gross = Math.round(Number(req.body?.amount || 0));
  if (gross <= 0) return res.status(400).json({ message: 'Дүн буруу.' });
  if (req.member.walletBalance < gross) {
    return res.status(400).json({ message: 'Үлдэгдэл хүрэлцэхгүй.' });
  }
  const vat = Math.round(gross * 0.1);
  const net = gross - vat;
  await sequelize.transaction(async (t) => {
    await req.member.decrement('walletBalance', { by: gross, transaction: t });
    await Transaction.create(
      {
        memberId: req.member.id,
        title: `Wallet таталт (гардуулах ${net}, НӨАТ ${vat})`,
        amount: -gross,
        kind: 'topup',
      },
      { transaction: t }
    );
  });
  await req.member.reload();
  res.json({
    balance: req.member.walletBalance,
    gross,
    vat,
    net,
    member: serializeMember(req.member, req),
  });
});

router.get('/orders', async (req, res) => {
  await refreshMemberPendingOrders(req.member.id);
  const orders = await Order.findAll({
    where: { memberId: req.member.id },
    include: [
      { model: OrderItem, as: 'items', include: [Product] },
      Payment,
    ],
    order: [['createdAt', 'DESC']],
  });
  res.json({ orders: orders.map((order) => serializeOrder(order, req, { member: req.member })) });
});

router.post('/orders/qr', async (req, res) => {
  try {
    const result = await createMostCheckout(req.member, req.body?.items);
    res.json({
      ok: true,
      order: serializeOrder(result.order, req, { member: req.member, payment: result.payment }),
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message || 'QR үүсгэж чадсангүй.' });
  }
});

router.get('/orders/:id', async (req, res) => {
  const order = await loadOrderBundle(req.params.id, req.member.id);
  if (!order) return res.status(404).json({ message: 'Захиалга олдсонгүй.' });
  res.json({ order: serializeOrder(order, req, { member: req.member }) });
});

async function handleMostCallback(req, res) {
  try {
    const current = await confirmMostCallback(req.params.id, req.member.id);
    if (!current) return res.status(404).json({ message: 'Захиалга олдсонгүй.' });
    res.json({ order: serializeOrder(current, req, { member: req.member }) });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message || 'Төлбөр шалгаж чадсангүй.' });
  }
}

router.get('/orders/:id/payment', handleMostCallback);
router.post('/orders/:id/callback', handleMostCallback);

router.post('/orders/:id/cancel', async (req, res) => {
  const order = await loadOrderBundle(req.params.id, req.member.id);
  if (!order) return res.status(404).json({ message: 'Захиалга олдсонгүй.' });
  if (order.status !== 'pending') {
    return res.status(400).json({ message: 'Зөвхөн хүлээгдэж буй захиалгыг цуцална.' });
  }
  const cancelled = await cancelPendingOrder(order);
  res.json({ ok: true, order: serializeOrder(cancelled, req, { member: req.member }) });
});

router.post('/orders', async (req, res) => {
  try {
    const result = await createWalletOrder(req.member, req.body?.items);
    res.json({
      ok: true,
      order: serializeOrder(result.order, req, { member: req.member }),
      member: serializeMember(req.member, req),
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message || 'Захиалга амжилтгүй.' });
  }
});

router.get('/notices', async (req, res) => {
  const notices = filterNoticesForAudience(
    await Notice.findAll({
      where: { published: true },
      order: [['createdAt', 'DESC']],
    }),
    { memberId: req.member.id, typeIds: [req.member.memberTypeId] }
  );
  res.json({ notices: notices.map(serializeNotice) });
});

router.get('/profile', async (req, res) => {
  res.json({ member: serializeMember(req.member, req) });
});

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = /^image\/(jpeg|png|gif|webp)$/.test(file.mimetype);
    cb(ok ? null : new Error('Зөвхөн JPG, PNG, GIF, WEBP зураг оруулна.'), ok);
  },
});

function singleAvatarFile(req, res, next) {
  avatarUpload.single('file')(req, res, (err) => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'Зургийн хэмжээ 8MB-аас хэтэрч болохгүй.' });
    }
    return res.status(400).json({ message: err.message || 'Файл оруулахад алдаа гарлаа.' });
  });
}

router.post('/profile/avatar', singleAvatarFile, async (req, res) => {
  if (!isConfigured()) {
    return res.status(500).json({ message: 'Cloudinary тохиргоо дутуу байна.' });
  }
  if (!req.file) return res.status(400).json({ message: 'Файл олдсонгүй.' });
  try {
    const result = await uploadBuffer(req.file.buffer, {
      folder: 'prime/avatars',
      resourceType: 'image',
    });
    await req.member.update({ avatarUrl: result.secure_url });
    res.json({
      url: result.secure_url,
      member: serializeMember(req.member, req),
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message || 'Cloudinary upload амжилтгүй.' });
  }
});

router.get('/points', async (req, res) => {
  res.json(await listPointHistory(req.member, {
    kind: req.query.kind,
    matchTypeId: req.query.matchTypeId,
  }));
});

router.get('/qr', async (req, res) => {
  res.json({
    payload: `PRIME|${req.member.memberCode}|${Date.now()}`,
    member: serializeMember(req.member, req),
    ttl: 30,
  });
});

router.get('/attendance', async (req, res) => {
  const nowParts = clubYearMonth();
  const year = Number(req.query.year) || nowParts.year;
  const month = Number(req.query.month) || nowParts.month;
  const { start, end } = clubMonthRange(year, month);
  const records = await Attendance.findAll({
    where: { memberId: req.member.id, createdAt: { [Op.gte]: start, [Op.lt]: end } },
    order: [['createdAt', 'DESC']],
  });
  const attended = records.length;
  const goal = 12;
  res.json({
    month: `${year} оны ${month} сар`,
    attended,
    missed: 0,
    goal,
    percent: Math.min(100, Math.round((attended / goal) * 100)),
    calendarDays: records.map((row) => ({
      day: Number(clubDateKey(row.createdAt).slice(8, 10)),
      kind: row.kind,
    })),
    logs: records.map(serializeAttendance),
  });
});

router.get('/attendance/status', async (req, res) => {
  const open = await openSession(req.member.id);
  res.json({
    present: Boolean(open),
    session: serializeSession(open),
    club: await loadClubStatus(),
  });
});

router.get('/attendance/present', async (req, res) => {
  const [rows, club] = await Promise.all([listPresentToday(), loadClubStatus()]);
  res.json({
    members: rows.map((row) => serializePresentMember(row, req, req.member.id)),
    club,
  });
});

router.post('/attendance/scan', async (req, res) => {
  if (!memberHasPermission(req.member, 'app.attendance')) {
    return res.status(403).json({ message: 'Таны гишүүнчлэлийн түвшинд өдөр тутмын бэлтгэл / QR эрхгүй.' });
  }
  if (!parseClubQrPayload(req.body?.payload)) {
    return res.status(400).json({ message: 'Клубын ирцийн QR буруу байна. Хэвлэсэн кодыг уншуулна уу.' });
  }
  try {
    const club = await loadClubStatus();
    if (club.open === false) {
      return res.status(403).json({ message: 'Клуб хаалттай байна. Ирсэн бүртгэл хийх боломжгүй.' });
    }
    const location = await loadClubLocation();
    assertWithinClub(req.body?.latitude, req.body?.longitude, location);
    const result = await checkIn(req.member);
    await req.member.reload();
    res.json({
      action: result.action,
      message: result.message,
      hours: result.hours,
      xpAwarded: result.xpAwarded,
      session: serializeSession(result.attendance),
      member: serializeMember(req.member, req),
      club: await loadClubStatus(),
    });
  } catch (e) {
    res.status(e.statusCode || 400).json({ message: e.message });
  }
});

router.post('/attendance/check-out', async (req, res) => {
  if (!memberHasPermission(req.member, 'app.attendance')) {
    return res.status(403).json({ message: 'Таны гишүүнчлэлийн түвшинд өдөр тутмын бэлтгэл / QR эрхгүй.' });
  }
  try {
    const result = await checkOut(req.member);
    await req.member.reload();
    res.json({
      action: result.action,
      message: result.message,
      hours: result.hours,
      xpAwarded: result.xpAwarded,
      session: serializeSession(result.attendance),
      member: serializeMember(req.member, req),
      club: await loadClubStatus(),
    });
  } catch (e) {
    res.status(e.statusCode || 400).json({ message: e.message });
  }
});

module.exports = router;
