const { Op } = require('sequelize');
const { clubDateKey, parseClubDateTime } = require('./club');
const { toDateOnly } = require('./dates');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(value) {
  return UUID_RE.test(String(value || '').trim());
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function findCompetitionByRef(id, options = {}) {
  const { Competition } = require('../models');
  const ref = String(id || '').trim();
  if (!ref) return null;
  if (isUuid(ref)) {
    return Competition.findByPk(ref, options);
  }
  const rows = await Competition.findAll(options);
  const slug = slugify(ref);
  return rows.find((row) => {
    const titleSlug = slugify(row.title);
    return titleSlug === slug || titleSlug.startsWith(`${slug}-`) || slug.startsWith(`${titleSlug}-`);
  }) || null;
}

const DEFAULT_COMPETITION_LEVELS = [
  { name: 'Level I', rank: 1, sortOrder: 1 },
  { name: 'Level II', rank: 2, sortOrder: 2 },
  { name: 'Level III', rank: 3, sortOrder: 3 },
  { name: 'Level IV', rank: 4, sortOrder: 4 },
  { name: 'Level V', rank: 5, sortOrder: 5 },
];

function isPublishedCompetition(competition) {
  return Boolean(competition) && competition.published !== false;
}

function eventLastDateKey(competition = {}) {
  const end = competition.eventEndDate || competition.eventDate;
  if (!end) return null;
  if (end instanceof Date && !Number.isNaN(end.getTime())) return clubDateKey(end);
  return toDateOnly(end) || null;
}

function resolveCompetitionStatus(competition = {}, now = new Date()) {
  const last = eventLastDateKey(competition);
  if (last && last < clubDateKey(now)) return 'past';
  const openAt = parseClubDateTime(competition.registrationOpenAt);
  if (openAt && now < openAt) return 'upcoming';
  const closeAt = parseClubDateTime(competition.registrationCloseAt);
  if (closeAt && now > closeAt) return 'upcoming';
  return 'open';
}

function isBeforeRegistrationClose(competition = {}, now = new Date()) {
  if (resolveCompetitionStatus(competition, now) === 'past') return false;
  const closeAt = parseClubDateTime(competition.registrationCloseAt);
  if (closeAt && now >= closeAt) return false;
  return true;
}

function notPastCompetitionWhere(now = new Date()) {
  const today = clubDateKey(now);
  return {
    [Op.or]: [
      { eventEndDate: { [Op.gte]: today } },
      { eventEndDate: null, eventDate: { [Op.gte]: today } },
      { eventEndDate: null, eventDate: null },
    ],
  };
}

function publicCompetitionWhere(extra = {}) {
  return {
    published: { [Op.ne]: false },
    ...extra,
  };
}

function haltIfNotPublic(competition, res) {
  if (isPublishedCompetition(competition)) return false;
  res.status(404).json({ message: 'Тэмцээн олдсонгүй.' });
  return true;
}

function competitionLookupInclude({ MatchType, CompetitionLevel }) {
  return [
    { model: MatchType, required: false },
    { model: CompetitionLevel, required: false },
  ];
}

function inferCompetitionLevelRank(label) {
  const hay = String(label || '').toLowerCase();
  if (/level\s*(5|v)\b|5-р\s*түвш/.test(hay)) return 5;
  if (/level\s*(4|iv)\b|4-р\s*түвш/.test(hay)) return 4;
  if (/level\s*(3|iii)\b|3-р\s*түвш|3\+\s*түвш/.test(hay)) return 3;
  if (/level\s*(2|ii)\b|2-р\s*түвш/.test(hay)) return 2;
  if (/level\s*(1|i)\b|1-р\s*түвш/.test(hay)) return 1;
  return null;
}

function matchCompetitionLevel(label, levels = []) {
  const hay = String(label || '').trim().toLowerCase();
  if (!hay || !levels.length) return null;
  const exact = levels.find((row) => String(row.name || '').trim().toLowerCase() === hay);
  if (exact) return exact;
  const rank = inferCompetitionLevelRank(label);
  if (!rank) return null;
  return levels.find((row) => Number(row.rank) === rank) || null;
}

async function ensureCompetitionLevels() {
  const { Competition, CompetitionLevel } = require('../models');
  const count = await CompetitionLevel.count();
  if (count === 0) {
    await CompetitionLevel.bulkCreate(DEFAULT_COMPETITION_LEVELS);
  }
  const levels = await CompetitionLevel.findAll({ order: [['rank', 'ASC'], ['sortOrder', 'ASC']] });
  const unmatched = await Competition.findAll({
    where: {
      competitionLevelId: null,
      level: { [Op.and]: [{ [Op.ne]: null }, { [Op.ne]: '' }] },
    },
  });
  for (const competition of unmatched) {
    const match = matchCompetitionLevel(competition.level, levels);
    if (!match) continue;
    await competition.update({ competitionLevelId: match.id, level: match.name });
  }
}

module.exports = {
  isUuid,
  slugify,
  findCompetitionByRef,
  isPublishedCompetition,
  publicCompetitionWhere,
  notPastCompetitionWhere,
  haltIfNotPublic,
  competitionLookupInclude,
  inferCompetitionLevelRank,
  matchCompetitionLevel,
  ensureCompetitionLevels,
  resolveCompetitionStatus,
  isBeforeRegistrationClose,
  DEFAULT_COMPETITION_LEVELS,
};
