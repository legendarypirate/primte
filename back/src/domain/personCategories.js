const PersonCategory = require('../models/personCategory');

const DEFAULT_PERSON_CATEGORIES = [
  {
    code: 'uncategorized',
    name: 'Uncategorized',
    comment: 'Индивидуал категори сонгохгүй. Division-ий Overall-д л орно.',
    gender: null,
    ageRule: null,
    ageLimit: null,
    electCode: null,
    fallbackCode: null,
    isSystem: true,
    sortOrder: 0,
  },
  {
    code: 'lady',
    name: 'Lady',
    comment: 'Эмэгтэй тамирчид.',
    gender: 'female',
    ageRule: null,
    ageLimit: null,
    electCode: null,
    fallbackCode: null,
    isSystem: true,
    sortOrder: 1,
  },
  {
    code: 'grand_junior',
    name: 'Grand Junior',
    comment: '14 нас хүртэл (14 болсон жилийн 12-р сарын 31 хүртэл). Super Junior-д шилжиж болно, хоёуланд нь биш. Хүрэлцэхгүй бол Super Junior руу шилжинэ.',
    gender: null,
    ageRule: 'under_year_end',
    ageLimit: 14,
    electCode: 'super_junior',
    fallbackCode: 'super_junior',
    isSystem: true,
    sortOrder: 2,
  },
  {
    code: 'lady_grand_junior',
    name: 'Lady Grand Junior',
    comment: 'Эмэгтэй, 14 нас хүртэл (14 болсон жилийн 12-р сарын 31 хүртэл). Lady Super Junior-д шилжиж болно, хоёуланд нь биш. Хүрэлцэхгүй бол Lady Super Junior руу шилжинэ.',
    gender: 'female',
    ageRule: 'under_year_end',
    ageLimit: 14,
    electCode: 'lady_super_junior',
    fallbackCode: 'lady_super_junior',
    isSystem: true,
    sortOrder: 3,
  },
  {
    code: 'super_junior',
    name: 'Super Junior',
    comment: '18 нас хүртэл (18 болсон жилийн 12-р сарын 31 хүртэл). Junior-д шилжиж болно, хоёуланд нь биш. Хүрэлцэхгүй бол Junior руу шилжинэ.',
    gender: null,
    ageRule: 'under_year_end',
    ageLimit: 18,
    electCode: 'junior',
    fallbackCode: 'junior',
    isSystem: true,
    sortOrder: 4,
  },
  {
    code: 'lady_super_junior',
    name: 'Lady Super Junior',
    comment: 'Эмэгтэй, 18 нас хүртэл (18 болсон жилийн 12-р сарын 31 хүртэл). Lady Junior-д шилжиж болно, хоёуланд нь биш. Хүрэлцэхгүй бол Lady Junior руу шилжинэ.',
    gender: 'female',
    ageRule: 'under_year_end',
    ageLimit: 18,
    electCode: 'lady_junior',
    fallbackCode: 'lady_junior',
    isSystem: true,
    sortOrder: 5,
  },
  {
    code: 'junior',
    name: 'Junior',
    comment: '21 нас хүртэл (21 болсон жилийн 12-р сарын 31 хүртэл).',
    gender: null,
    ageRule: 'under_year_end',
    ageLimit: 21,
    electCode: null,
    fallbackCode: null,
    isSystem: true,
    sortOrder: 6,
  },
  {
    code: 'lady_junior',
    name: 'Lady Junior',
    comment: 'Эмэгтэй, 21 нас хүртэл (21 болсон жилийн 12-р сарын 31 хүртэл).',
    gender: 'female',
    ageRule: 'under_year_end',
    ageLimit: 21,
    electCode: null,
    fallbackCode: null,
    isSystem: true,
    sortOrder: 7,
  },
  {
    code: 'senior',
    name: 'Senior',
    comment: 'Тэмцээний эхний өдөр 50 нас хүрсэн.',
    gender: null,
    ageRule: 'over_match_day',
    ageLimit: 50,
    electCode: null,
    fallbackCode: null,
    isSystem: true,
    sortOrder: 8,
  },
  {
    code: 'lady_senior',
    name: 'Lady Senior',
    comment: 'Эмэгтэй, тэмцээний эхний өдөр 50 нас хүрсэн. Lady-д шилжиж болно, хоёуланд нь биш. Хүрэлцэхгүй бол Lady руу шилжинэ.',
    gender: 'female',
    ageRule: 'over_match_day',
    ageLimit: 50,
    electCode: 'lady',
    fallbackCode: 'lady',
    isSystem: true,
    sortOrder: 9,
  },
  {
    code: 'super_senior',
    name: 'Super Senior',
    comment: 'Тэмцээний эхний өдөр 60 нас хүрсэн. Senior-д шилжиж болно, хоёуланд нь биш. Хүрэлцэхгүй бол Senior руу шилжинэ.',
    gender: null,
    ageRule: 'over_match_day',
    ageLimit: 60,
    electCode: 'senior',
    fallbackCode: 'senior',
    isSystem: true,
    sortOrder: 10,
  },
  {
    code: 'grand_senior',
    name: 'Grand Senior',
    comment: 'Тэмцээний эхний өдөр 70 нас хүрсэн. Super Senior-д шилжиж болно, хоёуланд нь биш. Хүрэлцэхгүй бол Super Senior руу шилжинэ.',
    gender: null,
    ageRule: 'over_match_day',
    ageLimit: 70,
    electCode: 'super_senior',
    fallbackCode: 'super_senior',
    isSystem: true,
    sortOrder: 11,
  },
];

const NAME_ALIASES = {
  overall: 'uncategorized',
  uncategorized: 'uncategorized',
};

function uniqueIds(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((id) => String(id || '').trim()).filter(Boolean))];
}

function slugCode(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

function parseDate(value) {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function ageOnDate(birthday, onDate) {
  let age = onDate.getFullYear() - birthday.getFullYear();
  const monthDiff = onDate.getMonth() - birthday.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && onDate.getDate() < birthday.getDate())) age -= 1;
  return age;
}

function isFemale(gender) {
  const value = String(gender || '').trim().toLowerCase();
  return ['эм', 'эмэгтэй', 'female', 'f', 'woman', 'lady', '2'].includes(value);
}

function ruleLabel(row) {
  const parts = [];
  if (row.gender === 'female') parts.push('Эмэгтэй');
  if (row.ageRule === 'under_year_end' && row.ageLimit) {
    parts.push(`${row.ageLimit} нас хүртэл (тухайн жилийн 12/31)`);
  }
  if (row.ageRule === 'over_match_day' && row.ageLimit) {
    parts.push(`Тэмцээний эхний өдөр ${row.ageLimit}+`);
  }
  return parts.join(' · ');
}

function serializePersonCategory(row) {
  const elect = DEFAULT_PERSON_CATEGORIES.find((item) => item.code === row.electCode);
  const fallback = DEFAULT_PERSON_CATEGORIES.find((item) => item.code === row.fallbackCode);
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    comment: row.comment,
    gender: row.gender || null,
    ageRule: row.ageRule || null,
    ageLimit: row.ageLimit ?? null,
    electCode: row.electCode || null,
    electName: elect?.name || null,
    fallbackCode: row.fallbackCode || null,
    fallbackName: fallback?.name || null,
    isSystem: Boolean(row.isSystem),
    sortOrder: row.sortOrder,
    ruleLabel: ruleLabel(row),
  };
}

function memberProgramCategory(member = {}) {
  if (member.category) return String(member.category).trim().toLowerCase();
  const type = member.MemberType || member.memberType;
  if (type?.category) return String(type.category).trim().toLowerCase();
  return '';
}

function memberEligibleFor(row, member = {}, matchDate) {
  const code = String(row.code || '').trim().toLowerCase();
  if (code === 'uncategorized' || (!row.gender && !row.ageRule)) return true;
  if (row.gender === 'female' && !isFemale(member.gender)) return false;
  if (!row.ageRule || !row.ageLimit) return true;
  const birthday = parseDate(member.birthday);
  if (!birthday) {
    if (row.ageRule === 'under_year_end' && memberProgramCategory(member) === 'junior') return true;
    if (row.ageRule === 'over_match_day') return false;
    return false;
  }
  const onDate = parseDate(matchDate) || new Date();
  if (row.ageRule === 'under_year_end') {
    return onDate.getFullYear() <= birthday.getFullYear() + Number(row.ageLimit);
  }
  if (row.ageRule === 'over_match_day') {
    return ageOnDate(birthday, onDate) >= Number(row.ageLimit);
  }
  return true;
}

function eligiblePersonCategories(categories, member, matchDate) {
  return (categories || []).filter((row) => memberEligibleFor(row, member, matchDate));
}

async function ensurePersonCategories() {
  const existing = await PersonCategory.findAll();
  const byCode = new Map();
  const byName = new Map();
  for (const row of existing) {
    if (row.code) byCode.set(String(row.code).toLowerCase(), row);
    byName.set(String(row.name || '').trim().toLowerCase(), row);
  }

  for (const spec of DEFAULT_PERSON_CATEGORIES) {
    const found = byCode.get(spec.code) || byName.get(spec.name.toLowerCase()) || (
      spec.code === 'uncategorized' ? byName.get('overall') : null
    );
    if (found) {
      await found.update({
        code: spec.code,
        name: spec.name,
        comment: found.code === spec.code && found.comment ? found.comment : spec.comment,
        gender: spec.gender,
        ageRule: spec.ageRule,
        ageLimit: spec.ageLimit,
        electCode: spec.electCode,
        fallbackCode: spec.fallbackCode,
        isSystem: true,
        sortOrder: spec.sortOrder,
      });
      byCode.set(spec.code, found);
    } else {
      const created = await PersonCategory.create(spec);
      byCode.set(spec.code, created);
    }
  }

  return PersonCategory.findAll({ order: [['sortOrder', 'ASC'], ['name', 'ASC']] });
}

function namesToCategoryIds(names, categories) {
  const byName = new Map();
  const byCode = new Map();
  for (const row of categories) {
    byName.set(String(row.name || '').trim().toLowerCase(), row.id);
    if (row.code) byCode.set(String(row.code).toLowerCase(), row.id);
  }
  return uniqueIds((names || []).map((name) => {
    const key = String(name || '').trim().toLowerCase();
    return byName.get(key) || byCode.get(NAME_ALIASES[key] || key) || byCode.get(slugCode(key));
  }));
}

function categoryPayload(row) {
  const serialized = serializePersonCategory(row);
  return {
    id: serialized.id,
    code: serialized.code,
    name: serialized.name,
    comment: serialized.comment,
    ruleLabel: serialized.ruleLabel,
    electName: serialized.electName,
    fallbackName: serialized.fallbackName,
  };
}

function sanitizeDivisionCategories(input, divisionIds, categories) {
  const allowedDiv = new Set(uniqueIds(divisionIds));
  const byId = new Map(categories.map((row) => [row.id, row]));
  const allowedCat = new Set(categories.map((row) => row.id));
  const rows = Array.isArray(input) ? input : [];
  const byDiv = new Map();

  for (const row of rows) {
    const divisionId = String(row?.divisionId || '').trim();
    if (!allowedDiv.has(divisionId)) continue;
    let categoryIds = uniqueIds(row?.categoryIds).filter((id) => allowedCat.has(id));
    if (!categoryIds.length && Array.isArray(row?.names)) {
      categoryIds = namesToCategoryIds(row.names, categories);
    }
    if (!categoryIds.length && Array.isArray(row?.categories)) {
      categoryIds = namesToCategoryIds(row.categories, categories);
    }
    byDiv.set(divisionId, categoryIds);
  }

  return [...allowedDiv]
    .map((divisionId) => {
      const categoryIds = byDiv.get(divisionId) || [];
      const items = categoryIds.map((id) => byId.get(id)).filter(Boolean);
      return {
        divisionId,
        categoryIds,
        names: items.map((item) => item.name),
        categories: items.map(categoryPayload),
      };
    })
    .filter((row) => row.categoryIds.length > 0);
}

function openDivisionIdSet(competition) {
  const rows = Array.isArray(competition?.divisionCategories) ? competition.divisionCategories : [];
  if (!rows.length) return null;
  const ids = new Set();
  for (const row of rows) {
    const names = Array.isArray(row?.names) ? row.names : [];
    const categoryIds = Array.isArray(row?.categoryIds) ? row.categoryIds : [];
    if (!names.length && !categoryIds.length) continue;
    const divisionId = String(row?.divisionId || '').trim();
    if (divisionId) ids.add(divisionId);
  }
  return ids;
}

function filterCompetitionDivisionIds(competition, divisionIds) {
  const open = openDivisionIdSet(competition);
  const ids = uniqueIds(divisionIds);
  if (!open) return ids;
  if (!open.size) return [];
  return ids.filter((id) => open.has(String(id)));
}

function flattenCategoryNames(divisionCategories) {
  const names = [];
  const seen = new Set();
  for (const row of divisionCategories || []) {
    for (const name of row.names || []) {
      if (!name || seen.has(name)) continue;
      seen.add(name);
      names.push(name);
    }
  }
  return names;
}

function migrateLegacyDivisionCategories(divisionIds, categoryNames, categories) {
  const ids = namesToCategoryIds(categoryNames, categories);
  return uniqueIds(divisionIds).map((divisionId) => ({
    divisionId,
    categoryIds: ids,
  }));
}

async function applyPersonCategoryFields(out) {
  if (!('divisionIds' in out) && !('divisionCategories' in out) && !('categories' in out)) return out;
  const categories = await ensurePersonCategories();
  const divisionIds = Array.isArray(out.divisionIds) ? uniqueIds(out.divisionIds) : [];
  let raw = out.divisionCategories;
  if (!Array.isArray(raw) && Array.isArray(out.categories)) {
    raw = migrateLegacyDivisionCategories(divisionIds, out.categories, categories);
  }
  out.divisionCategories = sanitizeDivisionCategories(raw, divisionIds, categories);
  out.divisionIds = uniqueIds(out.divisionCategories.map((row) => row.divisionId));
  out.categories = flattenCategoryNames(out.divisionCategories);
  return out;
}

function categoryAllowedOnCompetition(competition, categoryName, divisionId) {
  const wanted = String(categoryName || '').trim().toLowerCase();
  if (!wanted) return true;
  const rows = Array.isArray(competition.divisionCategories) ? competition.divisionCategories : [];
  const match = divisionId
    ? rows.find((row) => String(row.divisionId) === String(divisionId))
    : null;
  if (divisionId && match && !(match.names || []).length) return false;
  const names = (match?.names || competition.categories || []).map((name) => String(name).toLowerCase());
  if (!names.length) return !divisionId;
  return names.includes(wanted) || names.includes(NAME_ALIASES[wanted] || wanted);
}

function assertEligibleCategory(competition, member, categoryName, { divisionId, categories, matchDate } = {}) {
  const name = String(categoryName || '').trim();
  if (!name) return;
  if (!categoryAllowedOnCompetition(competition, name, divisionId)) {
    const error = new Error('Энэ ангилалд энэ категори нээлгээгүй.');
    error.status = 400;
    throw error;
  }
  const catalog = categories || [];
  const row = catalog.find((item) => String(item.name).toLowerCase() === name.toLowerCase()
    || String(item.code).toLowerCase() === slugCode(name));
  if (row && !memberEligibleFor(row, member, matchDate || competition.eventDate)) {
    const error = new Error('Та энэ хүний ангилалд хамрагдахгүй.');
    error.status = 400;
    throw error;
  }
}

module.exports = {
  DEFAULT_PERSON_CATEGORIES,
  uniqueIds,
  isFemale,
  memberEligibleFor,
  eligiblePersonCategories,
  serializePersonCategory,
  ensurePersonCategories,
  sanitizeDivisionCategories,
  flattenCategoryNames,
  applyPersonCategoryFields,
  categoryAllowedOnCompetition,
  assertEligibleCategory,
  openDivisionIdSet,
  filterCompetitionDivisionIds,
  ageOnDate,
};
