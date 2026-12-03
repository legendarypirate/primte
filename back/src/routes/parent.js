const express = require('express');
const { Op } = require('sequelize');
const {
  Member,
  MemberType,
  DevelopmentActivity,
  Attendance,
  MemberProgress,
  Transaction,
  Order,
  OrderItem,
  Product,
  Payment,
  Notice,
  Competition,
  Registration,
  MatchType,
  CompetitionLevel,
  sequelize,
} = require('../models');
const { requireParent } = require('../middleware/auth');
const { loadClubStatus } = require('../services/clubStatus');
const { filterNoticesForAudience } = require('../domain/notices');
const { publicCompetitionWhere, notPastCompetitionWhere, haltIfNotPublic, competitionLookupInclude, findCompetitionByRef } = require('../domain/competitions');
const { clubDateKey, clubYearMonth, clubMonthRange } = require('../domain/club');
const competitionIncludes = competitionLookupInclude({ MatchType, CompetitionLevel });
const { listPointHistory } = require('../services/pointLedger');
const { matchPermissionForCompetition } = require('../rbac/catalog');
const { memberHasPermission } = require('../services/rbacService');
const {
  serializeMember,
  serializeChildSummary,
  serializeAttendance,
  serializeProgress,
  serializePurchase,
  serializeNotice,
  serializeCompetition,
  competitionMatchTypeIds,
  effectiveCompetitionSquads,
  withSquadOccupancy,
  squadRegistrationCountMap,
  formatDate,
  formatTime,
} = require('../utils/helpers');

const router = express.Router();
router.use(requireParent);

async function loadParentChildren(parentId) {
  return Member.findAll({
    where: { parentAccountId: parentId },
    include: [MemberType],
    order: [['name', 'ASC']],
  });
}

function eligibleChildrenFor(competition, children) {
  const requiredPermission = matchPermissionForCompetition(competition);
  return children
    .filter((child) => memberHasPermission(child, requiredPermission))
    .map((child) => ({ id: child.id, name: child.name }));
}

async function competitionJoinedMap() {
  const counts = await Registration.findAll({
    attributes: ['competitionId', [sequelize.fn('COUNT', sequelize.col('id')), 'joined']],
    where: { status: { [Op.ne]: 'cancelled' } },
    group: ['competitionId'],
    raw: true,
  });
  return Object.fromEntries(counts.map((c) => [c.competitionId, Number(c.joined)]));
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

async function serializeParentCompetition(competition, req, children, extra = {}) {
  const requiredPermission = matchPermissionForCompetition(competition);
  const eligible = eligibleChildrenFor(competition, children);
  const matchTypes = extra.matchTypes || await loadCompetitionMatchTypes(competition);
  const quoteMember = children.find((child) => eligible.some((row) => row.id === child.id)) || children[0];
  return {
    ...serializeCompetition(competition, req, {
      ...extra,
      matchTypes,
      requiredPermission,
      canRegister: eligible.length > 0,
      member: quoteMember,
      squads: withSquadOccupancy(
        effectiveCompetitionSquads(competition),
        extra.squadCounts || await squadRegistrationCountMap(competition.id),
      ),
    }),
    eligibleChildren: eligible,
  };
}

async function listParentCompetitions(req, { eligibleOnly = false } = {}) {
  const children = await loadParentChildren(req.parent.id);
  const competitions = await Competition.findAll({
    where: { ...publicCompetitionWhere(), ...notPastCompetitionWhere() },
    include: competitionIncludes,
    order: [['eventDate', 'ASC']],
  });
  const joined = await competitionJoinedMap();
  const rows = await Promise.all(
    competitions.map((competition) =>
      serializeParentCompetition(competition, req, children, { joined: joined[competition.id] || 0 })
    )
  );
  return eligibleOnly ? rows.filter((row) => (row.eligibleChildren || []).length > 0) : rows;
}

async function getChildForParent(parentId, childId) {
  return Member.findOne({
    where: { id: childId, parentAccountId: parentId },
    include: [MemberType, DevelopmentActivity, { model: DevelopmentActivity, as: 'developmentActivities' }, { model: MemberProgress, as: 'progress' }],
  });
}

router.get('/home', async (req, res) => {
  const children = await loadParentChildren(req.parent.id);
  const notices = filterNoticesForAudience(
    await Notice.findAll({
      where: { published: true },
      order: [['createdAt', 'DESC']],
      limit: 30,
    }),
    {
      typeIds: children.map((child) => child.memberTypeId),
      childMemberIds: children.map((child) => child.id),
    }
  ).slice(0, 5);
  res.json({
    parent: {
      id: req.parent.id,
      name: req.parent.name,
      phone: req.parent.phone,
      avatarUrl: req.parent.avatarUrl,
    },
    children: children.map((c) => serializeChildSummary(c, req)),
    competitions: await listParentCompetitions(req, { eligibleOnly: true }),
    club: await loadClubStatus(),
    notices: notices.map(serializeNotice),
    unreadNotices: notices.length,
  });
});

router.get('/competitions', async (req, res) => {
  res.json({ competitions: await listParentCompetitions(req, { eligibleOnly: true }) });
});

router.get('/competitions/:id', async (req, res) => {
  const children = await loadParentChildren(req.parent.id);
  const competition = await findCompetitionByRef(req.params.id, {
    include: competitionIncludes,
  });
  if (haltIfNotPublic(competition, res)) return;
  const joined = await Registration.count({
    where: { competitionId: competition.id, status: { [Op.ne]: 'cancelled' } },
  });
  res.json({
    competition: await serializeParentCompetition(competition, req, children, { joined }),
  });
});

router.get('/children', async (req, res) => {
  const children = await Member.findAll({
    where: { parentAccountId: req.parent.id },
    include: [MemberType],
    order: [['name', 'ASC']],
  });
  const matchTypes = await MatchType.findAll({ order: [['name', 'ASC']] });
  res.json({ children: children.map((c) => serializeChildSummary(c, req, { matchTypes })) });
});

router.get('/children/:id', async (req, res) => {
  const child = await getChildForParent(req.parent.id, req.params.id);
  if (!child) return res.status(404).json({ message: 'Хүүхэд олдсонгүй.' });

  const recentAttendance = await Attendance.findAll({
    where: { memberId: child.id },
    order: [['createdAt', 'DESC']],
    limit: 5,
  });
  const recentTx = await Transaction.findAll({
    where: { memberId: child.id },
    order: [['createdAt', 'DESC']],
    limit: 5,
  });

  const thisMonth = clubYearMonth();
  const { start: monthStart } = clubMonthRange(thisMonth.year, thisMonth.month);
  const monthAttendance = await Attendance.count({
    where: { memberId: child.id, createdAt: { [Op.gte]: monthStart } },
  });

  const matchTypes = await MatchType.findAll({ order: [['name', 'ASC']] });
  res.json({
    child: serializeMember(child, req, { matchTypes }),
    summary: serializeChildSummary(child, req, {
      attendancePercent: calcAttendancePercent(monthAttendance),
      matchTypes,
    }),
    progress: child.progress ? serializeProgress(child.progress) : null,
    recentActivity: [
      ...recentAttendance.map((a) => ({
        type: 'attendance',
        title: a.title || 'Клубт ирсэн',
        subtitle: a.kind === 'training' ? 'Сургалт' : 'Ирц',
        dateLabel: formatDate(a.createdAt),
        timeLabel: formatTime(a.createdAt),
      })),
      ...recentTx.map((t) => ({
        type: t.kind,
        title: t.title,
        subtitle: formatMntLabel(t.amount),
        dateLabel: formatDate(t.createdAt),
        timeLabel: formatTime(t.createdAt),
      })),
    ].slice(0, 6),
  });
});

router.get('/children/:id/attendance', async (req, res) => {
  const child = await getChildForParent(req.parent.id, req.params.id);
  if (!child) return res.status(404).json({ message: 'Хүүхэд олдсонгүй.' });

  const nowParts = clubYearMonth();
  const year = Number(req.query.year) || nowParts.year;
  const month = Number(req.query.month) || nowParts.month;
  const { start, end } = clubMonthRange(year, month);

  const records = await Attendance.findAll({
    where: { memberId: child.id, createdAt: { [Op.gte]: start, [Op.lt]: end } },
    order: [['createdAt', 'DESC']],
  });

  const attended = records.length;
  const missed = Math.max(0, Math.round(attended * 0.08));
  const goal = 12;

  res.json({
    month: `${year} оны ${month} сар`,
    attended,
    missed,
    goal,
    percent: calcAttendancePercent(attended, goal),
    calendarDays: records.map((r) => ({
      day: Number(clubDateKey(r.createdAt).slice(8, 10)),
      kind: r.kind,
    })),
    logs: records.map((r) => serializeAttendance(r)),
  });
});

router.get('/children/:id/points', async (req, res) => {
  const child = await getChildForParent(req.parent.id, req.params.id);
  if (!child) return res.status(404).json({ message: 'Хүүхэд олдсонгүй.' });
  res.json(await listPointHistory(child, {
    kind: req.query.kind,
    matchTypeId: req.query.matchTypeId,
  }));
});

router.get('/children/:id/progress', async (req, res) => {
  const child = await getChildForParent(req.parent.id, req.params.id);
  if (!child) return res.status(404).json({ message: 'Хүүхэд олдсонгүй.' });

  let progress = child.progress;
  if (!progress) {
    progress = await MemberProgress.findOne({ where: { memberId: child.id } });
  }

  res.json({
    child: serializeChildSummary(child, req),
    progress: progress
      ? serializeProgress(progress)
      : {
          accuracy: 82,
          speed: 76,
          stability: 89,
          tactical: 73,
          safety: 96,
          period: '3m',
          history: [{ label: 'Нарийвчлал', delta: '+18%', period: 'Сүүлийн 3 сар' }],
        },
  });
});

router.get('/children/:id/purchases', async (req, res) => {
  const child = await getChildForParent(req.parent.id, req.params.id);
  if (!child) return res.status(404).json({ message: 'Хүүхэд олдсонгүй.' });

  const category = req.query.category;
  const orders = await Order.findAll({
    where: { memberId: child.id },
    include: [{ model: OrderItem, as: 'items', include: [Product] }],
    order: [['createdAt', 'DESC']],
  });

  let purchases = [];
  for (const order of orders) {
    for (const item of order.items || []) {
      purchases.push(serializePurchase(item, order, req));
    }
  }

  const feeTx = await Transaction.findAll({
    where: { memberId: child.id, kind: { [Op.in]: ['fee', 'purchase'] } },
    order: [['createdAt', 'DESC']],
  });
  for (const tx of feeTx) {
    if (tx.kind === 'fee') {
      purchases.push({
        id: tx.id,
        title: tx.title,
        amount: Math.abs(tx.amount),
        dateLabel: formatDate(tx.createdAt),
        category: 'training',
        categoryLabel: 'Сургалт',
        image: null,
      });
    }
  }

  if (category && category !== 'all') {
    purchases = purchases.filter((p) => p.category === category);
  }

  purchases.sort((a, b) => b.dateLabel.localeCompare(a.dateLabel));
  res.json({ purchases });
});

router.post('/wallet/topup', async (req, res) => {
  const { memberId, amount, method = 'qpay', description } = req.body || {};
  if (!memberId || !amount || amount < 1000) {
    return res.status(400).json({ message: 'Гишүүн болон дүн зөв оруулна уу.' });
  }
  const child = await getChildForParent(req.parent.id, memberId);
  if (!child) return res.status(404).json({ message: 'Хүүхэд олдсонгүй.' });

  const ref = `QP${Date.now()}`;
  const payment = await Payment.create({
    parentId: req.parent.id,
    memberId: child.id,
    amount: Number(amount),
    method,
    status: 'pending',
    referenceId: ref,
    description: description || `${child.name} - PRIME Wallet цэнэглэх`,
  });

  res.json({
    payment: {
      id: payment.id,
      amount: payment.amount,
      method: payment.method,
      status: payment.status,
      referenceId: payment.referenceId,
      description: payment.description,
      memberName: child.name,
    },
  });
});

router.post('/wallet/topup/:id/confirm', async (req, res) => {
  const payment = await Payment.findOne({
    where: { id: req.params.id, parentId: req.parent.id },
  });
  if (!payment) return res.status(404).json({ message: 'Төлбөр олдсонгүй.' });
  if (payment.status === 'paid') {
    return res.json({ ok: true, payment, newBalance: null });
  }

  const result = await sequelize.transaction(async (t) => {
    const child = await Member.findByPk(payment.memberId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!child) throw new Error('Хүүхэд олдсонгүй.');

    child.walletBalance += payment.amount;
    await child.save({ transaction: t });
    payment.status = 'paid';
    await payment.save({ transaction: t });
    await Transaction.create(
      {
        memberId: child.id,
        title: 'Wallet цэнэглэл (QPay)',
        amount: payment.amount,
        kind: 'topup',
      },
      { transaction: t },
    );
    return child.walletBalance;
  });

  res.json({
    ok: true,
    payment: {
      id: payment.id,
      referenceId: payment.referenceId,
      amount: payment.amount,
      status: 'paid',
      dateLabel: formatDate(new Date()),
      timeLabel: formatTime(new Date()),
    },
    newBalance: result,
  });
});

router.get('/notices', async (req, res) => {
  const [rows, children] = await Promise.all([
    Notice.findAll({
      where: { published: true },
      order: [['createdAt', 'DESC']],
    }),
    Member.findAll({
      where: { parentAccountId: req.parent.id },
      attributes: ['id', 'memberTypeId'],
    }),
  ]);
  const notices = filterNoticesForAudience(
    rows,
    {
      typeIds: children.map((child) => child.memberTypeId),
      childMemberIds: children.map((child) => child.id),
    }
  );
  res.json({ notices: notices.map(serializeNotice) });
});

function calcAttendancePercent(attended, goal = 12) {
  return Math.min(100, Math.round((attended / goal) * 100));
}

function formatMntLabel(amount) {
  const sign = amount < 0 ? '-' : '';
  return `${sign}₮ ${Math.abs(amount).toLocaleString('en-US')}`;
}

module.exports = router;
