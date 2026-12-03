const { resolveCompetitionStatus } = require('../domain/competitions');
const { membershipDisplayLabel, membershipDisplayLevel } = require('../domain/membership');
const { clubTime, clubDateKey } = require('../domain/club');
const { resolveMemberNames } = require('../domain/names');
const { normalizeMemberTypeIds, noticeMemberIds } = require('../domain/notices');
const { memberRoleSlug, matchPermissionForCompetition } = require('../rbac/catalog');
const { quoteCompetitionFee, sanitizeFeeSchedule } = require('../domain/fees');
const { permissionsForMember, memberHasPermission } = require('../services/rbacService');

function publicUrl(req, path) {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${req.protocol}://${req.get('host')}${path.startsWith('/') ? path : `/${path}`}`;
}

function formatDate(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

function formatTime(value) {
  const d = new Date(value);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function discountPercentFor(originalPrice, price) {
  const original = Math.max(0, Number(originalPrice) || 0);
  const current = Math.max(0, Number(price) || 0);
  if (original <= current) return 0;
  return Math.min(99, Math.max(1, Math.round(((original - current) / original) * 100)));
}

function serializeProduct(product, req) {
  const images = (product.images?.length ? product.images : [product.imageUrl])
    .filter(Boolean)
    .map((path) => publicUrl(req, path));
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    originalPrice: Math.max(0, Number(product.originalPrice) || 0),
    discountPercent: discountPercentFor(product.originalPrice, product.price),
    image: images[0] || null,
    imageUrl: images[0] || null,
    images,
    category: product.category,
    categoryLabel: product.categoryLabel,
    subtitle: product.subtitle,
    description: product.description,
    features: product.features || [],
    stock: Math.max(0, Number(product.stock) || 0),
    inStock: Math.max(0, Number(product.stock) || 0) > 0,
    featured: Boolean(product.featured),
    isBestChoice: Boolean(product.featured),
    relatedIds: product.relatedIds || [],
    sortOrder: product.sortOrder,
  };
}

function serializeProductCategory(category, extra = {}) {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    sortOrder: category.sortOrder,
    parentId: category.parentId || null,
    parentName: extra.parentName ?? category.parent?.name ?? null,
    path: extra.path || category.name,
    depth: extra.depth ?? 0,
    childCount: extra.childCount ?? (Array.isArray(category.children) ? category.children.length : 0),
    productCount: extra.productCount ?? 0,
    totalProductCount: extra.totalProductCount ?? extra.productCount ?? 0,
  };
}

function serializeTraining(training, req, extra = {}) {
  return {
    id: training.id,
    title: training.title,
    subtitle: training.subtitle,
    eventDate: training.eventDate,
    dateLabel: formatDate(training.eventDate),
    timeLabel: training.timeLabel,
    capacity: training.capacity,
    fee: training.fee,
    joined: extra.joined ?? 0,
    image: publicUrl(req, training.imageUrl),
    imageUrl: publicUrl(req, training.imageUrl),
  };
}

function formatDateTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return `${clubDateKey(d).replace(/-/g, '.')} ${clubTime(d)}`;
}

function dateRangeLabel(start, end) {
  if (!start && !end) return '';
  if (!end || end === start) return formatDate(start || end);
  const s = new Date(start);
  const e = new Date(end);
  const [from, to] = s.getTime() <= e.getTime() ? [s, e] : [e, s];
  if (from.getFullYear() === to.getFullYear() && from.getMonth() === to.getMonth()) {
    const y = from.getFullYear();
    const m = String(from.getMonth() + 1).padStart(2, '0');
    return `${y}.${m}.${String(from.getDate()).padStart(2, '0')} – ${String(to.getDate()).padStart(2, '0')}`;
  }
  return `${formatDate(from)} – ${formatDate(to)}`;
}

function buildCompetitionFacts(competition) {
  if (Array.isArray(competition.facts) && competition.facts.length) {
    return competition.facts;
  }
  const facts = [];
  if (competition.organizer) {
    facts.push({ icon: 'group', title: 'Зохион байгуулагч', body: competition.organizer });
  }
  if (competition.location) {
    facts.push({ icon: 'location', title: 'Байршил', body: competition.location });
  }
  const levelName = competitionLevelName(competition);
  if (levelName) {
    facts.push({ icon: 'level', title: 'Түвшин', body: levelName });
  }
  if (competition.eventDate) {
    facts.push({
      icon: 'calendar',
      title: 'Огноо',
      body: dateRangeLabel(competition.eventDate, competition.eventEndDate),
    });
  }
  if (competition.stageCount) {
    facts.push({ icon: 'target', title: 'Стэйж', body: String(competition.stageCount) });
  }
  if (competition.minShots) {
    facts.push({ icon: 'shots', title: 'Мин. буудалт', body: `${competition.minShots}+` });
  }
  if (competition.fee) {
    facts.push({ icon: 'fee', title: 'Хураамж', body: `${competition.fee.toLocaleString()} ₮` });
  }
  return facts;
}

function competitionMatchTypeIds(competition = {}) {
  const fromArray = Array.isArray(competition.matchTypeIds)
    ? competition.matchTypeIds.map((id) => String(id || '').trim()).filter(Boolean)
    : [];
  if (fromArray.length) return [...new Set(fromArray)];
  if (competition.matchTypeId) return [String(competition.matchTypeId)];
  return [];
}

function competitionLevelName(competition = {}, extra = {}) {
  return extra.competitionLevel?.name
    || competition.CompetitionLevel?.name
    || competition.competitionLevel?.name
    || competition.level
    || '';
}

function serializeCompetitionLevel(competition = {}, extra = {}) {
  const row = extra.competitionLevel || competition.CompetitionLevel || competition.competitionLevel || null;
  if (!row) {
    return {
      competitionLevelId: competition.competitionLevelId || null,
      competitionLevel: null,
      level: competition.level || '',
    };
  }
  const competitionLevel = {
    id: row.id,
    name: row.name,
    rank: row.rank,
    sortOrder: row.sortOrder,
  };
  return {
    competitionLevelId: competitionLevel.id,
    competitionLevel,
    level: competitionLevel.name || competition.level || '',
  };
}

function serializeCompetition(competition, req, extra = {}) {
  const registration = extra.registration || null;
  const isRegistered = Boolean(extra.registered || registration);
  const status = resolveCompetitionStatus(competition);

  const matchTypeIds = competitionMatchTypeIds(competition);
  const matchTypes = extra.matchTypes
    || (competition.MatchType
      ? [{ id: competition.MatchType.id, name: competition.MatchType.name, comment: competition.MatchType.comment }]
      : []);
  const matchType = extra.matchType || matchTypes[0] || null;
  const subtitle = matchTypes.map((t) => t.name).filter(Boolean).join(' · ') || competition.subtitle || '';
  const levelFields = serializeCompetitionLevel(competition, extra);
  const feeQuote = extra.feeQuote || quoteCompetitionFee(competition, {
    member: extra.member,
    category: extra.category,
    isJunior: extra.isJunior,
  });

  return {
    id: competition.id,
    title: competition.title,
    subtitle,
    dateLabel: dateRangeLabel(competition.eventDate, competition.eventEndDate) || formatDate(competition.eventDate),
    eventDate: competition.eventDate,
    eventEndDate: competition.eventEndDate,
    registrationOpenAt: competition.registrationOpenAt,
    registrationCloseAt: competition.registrationCloseAt,
    registrationOpenLabel: formatDateTime(competition.registrationOpenAt),
    registrationCloseLabel: formatDateTime(competition.registrationCloseAt),
    location: competition.location,
    organizer: competition.organizer,
    image: publicUrl(req, competition.imageUrl),
    imageUrl: publicUrl(req, competition.imageUrl),
    joined: extra.joined ?? 0,
    capacity: competition.capacity,
    fee: competition.fee,
    payableFee: feeQuote.payableFee,
    feeQuote,
    feeSchedule: sanitizeFeeSchedule(competition.feeSchedule),
    ...levelFields,
    stageCount: competition.stageCount,
    minShots: competition.minShots,
    stages: Array.isArray(competition.stages) ? competition.stages : [],
    about: competition.about,
    prizes: competition.prizes,
    rules: competition.rules,
    requirements: competition.requirements || [],
    refundPolicy: competition.refundPolicy || [],
    extraInfo: competition.extraInfo,
    mdName: competition.mdName,
    mdPhone: competition.mdPhone,
    mdEmail: competition.mdEmail,
    squadCapacity: competition.squadCapacity,
    squadsPerShift: competition.squadsPerShift,
    lateRegistrationNote: competition.lateRegistrationNote,
    matchTypeId: matchTypeIds[0] || competition.matchTypeId || null,
    matchTypeIds,
    matchType,
    matchTypes,
    divisionIds: competition.divisionIds || [],
    divisions: extra.divisions || [],
    categories: competition.categories || [],
    divisionCategories: Array.isArray(competition.divisionCategories) ? competition.divisionCategories : [],
    personCategories: extra.personCategories || [],
    eligibleCategories: extra.eligibleCategories || [],
    squads: extra.squads || (Array.isArray(competition.squads) ? competition.squads : []).filter(
      (s) => s && String(s.label || '').trim()
    ),
    schedule: competition.schedule || [],
    facts: buildCompetitionFacts(competition),
    tags: competition.tags || [],
    status,
    published: competition.published !== false,
    registered: isRegistered,
    registration: registration ? serializeRegistration(registration) : null,
    requiredPermission: extra.requiredPermission || matchPermissionForCompetition(competition),
    canRegister: extra.canRegister,
  };
}

function squadStageNames(competition, stageNumbers) {
  const stages = Array.isArray(competition?.stages) ? competition.stages : [];
  const byNumber = new Map(stages.map((row) => [Number(row.number), row]));
  return (Array.isArray(stageNumbers) ? stageNumbers : [])
    .map((n) => Number(n))
    .filter((n) => n > 0)
    .map((n) => {
      const stage = byNumber.get(n);
      return (stage && String(stage.name || '').trim()) || `Stage ${n}`;
    });
}

function competitionDateKey(value) {
  if (!value) return '';
  const match = String(value).trim().match(/^(\d{4})[.-](\d{2})[.-](\d{2})/);
  if (match) return `${match[1]}-${match[2]}-${match[3]}`;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function defaultSquadWindow(index) {
  const startHour = 9 + (index % 3) * 4;
  return {
    timeStart: `${String(startHour).padStart(2, '0')}:00`,
    timeEnd: `${String(startHour + 4).padStart(2, '0')}:00`,
  };
}

function squadCapacityOf(competition, row) {
  const n = Number(row?.capacity);
  if (Number.isFinite(n) && n > 0) return Math.min(500, Math.round(n));
  const fallback = Number(competition?.squadCapacity);
  if (Number.isFinite(fallback) && fallback > 0) return Math.round(fallback);
  return 8;
}

function decorateCompetitionSquad(competition, row, index) {
  const stageNumbers = [...new Set((Array.isArray(row?.stageNumbers) ? row.stageNumbers : [])
    .map((n) => Number(n))
    .filter((n) => n > 0))];
  const date = String(row?.date || '').trim() || competitionDateKey(competition?.eventDate);
  let timeStart = String(row?.timeStart || '').trim();
  let timeEnd = String(row?.timeEnd || '').trim();
  if (!timeStart && !timeEnd) {
    const window = defaultSquadWindow(index);
    timeStart = window.timeStart;
    timeEnd = window.timeEnd;
  }
  const capacity = squadCapacityOf(competition, row);
  return {
    label: String(row?.label || '').trim() || `SQ${index + 1}`,
    dayLabel: String(row?.dayLabel || '').trim() || (date ? 'Day 1' : ''),
    date,
    timeStart,
    timeEnd,
    finalDayStart: String(row?.finalDayStart || '').trim(),
    finalDayEnd: String(row?.finalDayEnd || '').trim(),
    stageNumbers,
    stageNames: squadStageNames(competition, stageNumbers),
    capacity,
    registeredCount: 0,
    remaining: capacity,
    isFull: false,
  };
}

function effectiveCompetitionSquads(competition) {
  const rows = Array.isArray(competition?.squads) ? competition.squads : [];
  const named = rows
    .map((row, index) => (row && typeof row === 'object' ? decorateCompetitionSquad(competition, row, index) : null))
    .filter(Boolean);
  if (named.length) return named;
  const count = Math.min(12, Math.max(1, Number(competition?.squadsPerShift) || 3));
  const stages = Array.isArray(competition?.stages) ? competition.stages : [];
  const stageNumbers = stages.map((row) => Number(row.number)).filter((n) => n > 0);
  return Array.from({ length: count }, (_, index) => decorateCompetitionSquad(
    competition,
    { label: `SQ${index + 1}`, stageNumbers },
    index
  ));
}

function resolveSquadLabel(competition, squadLabel) {
  const wanted = String(squadLabel || '').trim();
  const labels = effectiveCompetitionSquads(competition).map((row) => row.label);
  if (!wanted) return { error: { status: 400, message: 'Скуад сонгоно уу.' } };
  const match = labels.find((label) => label.toLowerCase() === wanted.toLowerCase());
  if (!match) return { error: { status: 400, message: 'Сонгосон скуад олдсонгүй.' } };
  return { squadLabel: match };
}

function withSquadOccupancy(squads, counts = {}) {
  return (Array.isArray(squads) ? squads : []).map((row) => {
    const registeredCount = Number(counts[String(row.label || '').trim().toLowerCase()]) || 0;
    const capacity = Math.max(0, Number(row.capacity) || 0);
    const remaining = capacity > 0 ? Math.max(0, capacity - registeredCount) : 0;
    return {
      ...row,
      registeredCount,
      remaining,
      isFull: capacity > 0 && registeredCount >= capacity,
    };
  });
}

async function squadRegistrationCountMap(competitionId) {
  const { Registration } = require('../models');
  const { Op } = require('sequelize');
  const rows = await Registration.findAll({
    attributes: ['squadLabel'],
    where: { competitionId, status: { [Op.ne]: 'cancelled' } },
    raw: true,
  });
  const map = {};
  for (const row of rows) {
    const key = String(row.squadLabel || '').trim().toLowerCase();
    if (!key) continue;
    map[key] = (map[key] || 0) + 1;
  }
  return map;
}

function squadCapacityForLabel(competition, squadLabel) {
  const wanted = String(squadLabel || '').trim().toLowerCase();
  const match = effectiveCompetitionSquads(competition).find((row) => row.label.toLowerCase() === wanted);
  return match ? match.capacity : 0;
}

function serializeRegistration(registration) {
  const member = registration.Member;
  const division = registration.Division;
  return {
    id: registration.id,
    memberId: registration.memberId,
    competitionId: registration.competitionId,
    divisionId: registration.divisionId,
    category: registration.category,
    squadLabel: registration.squadLabel,
    status: registration.status,
    paymentReference: registration.paymentReference,
    feePaid: registration.feePaid,
    quotedFee: registration.quotedFee,
    createdAt: registration.createdAt,
    member: member
      ? {
          id: member.id,
          name: member.name,
          memberCode: member.memberCode,
          phone: member.phone,
        }
      : null,
    division: division
      ? {
          id: division.id,
          abbreviation: division.abbreviation,
          name: division.name,
        }
      : null,
  };
}

function serializeChildSummary(member, req, extra = {}) {
  const type = member.MemberType;
  const category = type?.category || 'junior';
  const level = membershipDisplayLevel(type, member.xp, member.rp);
  return {
    id: member.id,
    name: member.name,
    firstName: member.firstName || null,
    lastName: member.lastName || null,
    memberCode: member.memberCode,
    avatarUrl: publicUrl(req, member.avatarUrl),
    xp: member.xp || 0,
    rp: member.rp || 0,
    rpTypes: extra.rpTypes || rpTypesFrom(member, extra.matchTypes),
    level,
    membershipLabel: membershipDisplayLabel(type, member.xp, member.rp),
    rank: member.rank,
    status: member.status,
    walletBalance: member.walletBalance,
    memberTypeName: type?.name || membershipDisplayLabel(type, member.xp, member.rp),
    category,
    memberTypeLevel: type?.level ?? null,
    validFromLabel: formatDate(member.validFrom),
    validToLabel: formatDate(member.validTo),
    attendancePercent: extra.attendancePercent ?? 0,
    competitionCount: member.competitionCount,
  };
}

function serializeAttendance(record) {
  const start = new Date(record.createdAt);
  const end = record.checkOutAt ? new Date(record.checkOutAt) : null;
  const isToday = start.toDateString() === new Date().toDateString();
  return {
    id: record.id,
    title: isToday ? 'Өнөөдөр' : formatDate(start),
    subtitle: record.title || 'Клубт ирсэн',
    kind: record.kind,
    dateLabel: formatDate(start),
    timeLabel: end ? `${formatTime(start)} - ${formatTime(end)}` : formatTime(start),
  };
}

function serializeNotice(notice) {
  return {
    id: notice.id,
    title: notice.title,
    body: notice.body,
    published: Boolean(notice.published),
    memberTypeIds: normalizeMemberTypeIds(notice.memberTypeIds),
    memberIds: noticeMemberIds(notice),
    createdAt: notice.createdAt,
    timeLabel: formatDateTime(notice.createdAt),
  };
}

function serializePresentMember(row, req, viewerId) {
  const member = row.Member || {};
  const names = resolveMemberNames(member);
  return {
    id: row.id,
    memberId: member.id || row.memberId,
    name: names.name || member.name || '',
    memberCode: member.memberCode || '',
    avatarUrl: publicUrl(req, member.avatarUrl),
    arrivedAt: row.createdAt,
    timeLabel: clubTime(row.createdAt),
    self: Boolean(viewerId) && member.id === viewerId,
  };
}

function serializeProgress(progress) {
  return {
    accuracy: progress.accuracy,
    speed: progress.speed,
    stability: progress.stability,
    tactical: progress.tactical,
    safety: progress.safety,
    period: progress.period,
    history: [
      {
        label: 'Нарийвчлал',
        delta: `${progress.accuracyDelta >= 0 ? '+' : ''}${progress.accuracyDelta}%`,
        period: 'Сүүлийн 3 сар',
      },
    ],
  };
}

function serializePurchase(item, order, req) {
  const product = item.Product;
  const category = product?.category || 'store';
  const categoryLabels = {
    bb: 'Дэлгүүр',
    gas: 'Дэлгүүр',
    clothing: 'Дэлгүүр',
    accessory: 'Дэлгүүр',
    store: 'Дэлгүүр',
    training: 'Сургалт',
    competition: 'Тэмцээн',
  };
  return {
    id: item.id,
    title: item.name,
    amount: item.price * item.quantity,
    dateLabel: formatDate(order.createdAt),
    category,
    categoryLabel: categoryLabels[category] || 'Дэлгүүр',
    image: publicUrl(req, product?.imageUrl),
  };
}

function memberActivityList(member) {
  const many = member.developmentActivities || member.DevelopmentActivities;
  if (Array.isArray(many) && many.length) {
    return [...many].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0) || String(a.name).localeCompare(String(b.name)));
  }
  if (member.DevelopmentActivity) return [member.DevelopmentActivity];
  return [];
}

function serializeActivity(activity) {
  if (!activity) return null;
  return { id: activity.id, name: activity.name, slug: activity.slug };
}

function rpBag(member) {
  const bag = member?.rpByMatchType;
  return bag && typeof bag === 'object' && !Array.isArray(bag) ? bag : {};
}

function rpTypesFrom(member, matchTypes = []) {
  const bag = rpBag(member);
  return (matchTypes || []).map((type) => ({
    id: type.id,
    name: type.name,
    comment: type.comment || '',
    rp: Math.max(0, Number(bag[type.id] || 0)),
  }));
}

function serializeMember(member, req, extra = {}) {
  const type = member.MemberType;
  const activities = memberActivityList(member);
  const activity = activities[0] || member.DevelopmentActivity || null;
  const activityNames = activities.map((row) => row.name).filter(Boolean);
  const parent = member.parent;
  const parentAccount = member.parentAccount;
  const category = type?.category || null;
  const level = membershipDisplayLevel(type, member.xp, member.rp);
  return {
    id: member.id,
    name: member.name,
    firstName: member.firstName || null,
    lastName: member.lastName || null,
    username: member.username || null,
    memberCode: member.memberCode,
    hasPassword: Boolean(member.passwordHash),
    phone: member.phone,
    email: member.email || null,
    birthday: member.birthday || null,
    gender: member.gender || null,
    classification: member.classification || null,
    avatarUrl: publicUrl(req, member.avatarUrl),
    motto: member.motto,
    xp: member.xp || 0,
    rp: member.rp || 0,
    rpTypes: extra.rpTypes || rpTypesFrom(member, extra.matchTypes),
    level,
    membershipLabel: membershipDisplayLabel(type, member.xp, member.rp),
    rank: member.rank,
    competitionCount: member.competitionCount,
    validFrom: member.validFrom,
    validTo: member.validTo,
    validFromLabel: formatDate(member.validFrom),
    validToLabel: formatDate(member.validTo),
    status: member.status,
    walletBalance: member.walletBalance,
    category,
    memberTypeLevel: type?.level ?? null,
    memberTypeId: member.memberTypeId,
    developmentActivityId: activity?.id || member.developmentActivityId || null,
    developmentActivityIds: activities.map((row) => row.id),
    developmentActivityName: activityNames.join(', '),
    parentId: member.parentId,
    parentAccountId: member.parentAccountId,
    parentMode: Boolean(member.parentProfile || member.Parent),
    parentProfileId: member.parentProfile?.id || member.Parent?.id || null,
    parentName: parentAccount?.name || member.parentName || parent?.name || null,
    parentPhone: parentAccount?.phone || member.parentPhone || parent?.phone || null,
    parentEmail: parentAccount?.email || member.parentEmail || null,
    memberType: type
      ? {
          id: type.id,
          name: type.name,
          slug: type.slug,
          category: type.category,
          level: type.level,
          requiresParent: type.requiresParent,
          hasAppAccess: type.hasAppAccess,
          isInactive: type.isInactive,
        }
      : null,
    developmentActivities: activities.map(serializeActivity),
    developmentActivity: activity
      ? { id: activity.id, name: activityNames.join(', ') || activity.name, slug: activity.slug }
      : null,
    roleSlug: memberRoleSlug(member),
    permissions: req?.memberPermissions || permissionsForMember(member),
  };
}

module.exports = {
  publicUrl,
  formatDate,
  formatTime,
  formatDateTime,
  dateRangeLabel,
  serializeProduct,
  serializeProductCategory,
  serializeCompetition,
  competitionMatchTypeIds,
  effectiveCompetitionSquads,
  resolveSquadLabel,
  withSquadOccupancy,
  squadRegistrationCountMap,
  squadCapacityForLabel,
  serializeRegistration,
  serializeTraining,
  serializeMember,
  serializeChildSummary,
  serializeAttendance,
  serializeNotice,
  serializePresentMember,
  serializeProgress,
  serializePurchase,
  memberHasPermission,
  rpTypesFrom,
};
