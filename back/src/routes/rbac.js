const express = require('express');
const bcrypt = require('bcryptjs');
const { Role, Admin, MemberType, DevelopmentActivity, MatchType, Division, PersonCategory, CompetitionLevel, Competition } = require('../models');
const { ensurePersonCategories, serializePersonCategory } = require('../domain/personCategories');
const { requireAdmin, requirePermission, requireAnyPermission, serializeAdmin } = require('../middleware/auth');
const { PERMISSIONS, groupedPermissions, catalogs, sanitizePermissions, KIND_META } = require('../rbac/catalog');
const { refreshCache } = require('../services/rbacService');

const router = express.Router();
router.use(requireAdmin);

function slugify(value) {
  const base = String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04ff]+/gi, '-')
    .replace(/^-|-$/g, '');
  return base || `role-${Date.now()}`;
}

router.get('/permissions', requirePermission('roles.manage'), (_req, res) => {
  res.json({
    permissions: PERMISSIONS,
    grouped: groupedPermissions(),
    catalogs: catalogs(),
    kinds: KIND_META,
  });
});

router.get('/roles', requirePermission('roles.manage'), async (req, res) => {
  const kind = String(req.query.kind || '').trim();
  const where = KIND_META[kind] ? { kind } : {};
  const roles = await Role.findAll({ where, order: [['sortOrder', 'ASC']] });
  res.json({ roles });
});

router.post('/roles', requirePermission('roles.manage'), async (req, res) => {
  const { name, description, permissions, isSuper, kind } = req.body || {};
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const roleKind = KIND_META[kind] ? kind : 'admin';
  const role = await Role.create({
    name,
    slug: slugify(name),
    description,
    kind: roleKind,
    permissions: sanitizePermissions(roleKind, permissions || []),
    isSuper: roleKind === 'admin' ? Boolean(isSuper) : false,
    isSystem: false,
    sortOrder: 99,
  });
  await refreshCache();
  res.status(201).json({ role });
});

router.put('/roles/:id', requirePermission('roles.manage'), async (req, res) => {
  const role = await Role.findByPk(req.params.id);
  if (!role) return res.status(404).json({ message: 'Төрөл олдсонгүй.' });
  const data = {};
  if (req.body.name !== undefined) data.name = req.body.name;
  if (req.body.description !== undefined) data.description = req.body.description;
  if (req.body.permissions !== undefined) {
    data.permissions = sanitizePermissions(role.kind, req.body.permissions);
  }
  if (req.body.isSuper !== undefined && !role.isSystem && role.kind === 'admin') {
    data.isSuper = req.body.isSuper;
  }
  await role.update(data);
  await refreshCache();
  res.json({ role });
});

router.delete('/roles/:id', requirePermission('roles.manage'), async (req, res) => {
  const role = await Role.findByPk(req.params.id);
  if (!role) return res.status(404).json({ message: 'Төрөл олдсонгүй.' });
  if (role.isSystem) return res.status(400).json({ message: 'Системийн төрөл устгах боломжгүй.' });
  const used = await Admin.count({ where: { roleId: role.id } });
  if (used) return res.status(400).json({ message: 'Энэ төрөлд админ холбогдсон байна.' });
  await role.destroy();
  res.json({ ok: true });
});

router.get('/member-types', requirePermission('member_types.manage'), async (_req, res) => {
  const memberTypes = await MemberType.findAll({ order: [['sortOrder', 'ASC']] });
  res.json({ memberTypes });
});

router.post('/member-types', requirePermission('member_types.manage'), async (req, res) => {
  const { name, category, level, isInactive, requiresParent, hasAppAccess } = req.body || {};
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const memberType = await MemberType.create({
    name,
    slug: slugify(name),
    category: category || 'official',
    level: level || null,
    isInactive: Boolean(isInactive),
    requiresParent: Boolean(requiresParent),
    hasAppAccess: hasAppAccess !== false && !isInactive,
    isSystem: false,
    sortOrder: 99,
  });
  res.status(201).json({ memberType });
});

router.put('/member-types/:id', requirePermission('member_types.manage'), async (req, res) => {
  const memberType = await MemberType.findByPk(req.params.id);
  if (!memberType) return res.status(404).json({ message: 'Төрөл олдсонгүй.' });
  await memberType.update({
    name: req.body.name ?? memberType.name,
    category: req.body.category ?? memberType.category,
    level: req.body.level === undefined ? memberType.level : req.body.level,
    isInactive: req.body.isInactive ?? memberType.isInactive,
    requiresParent: req.body.requiresParent ?? memberType.requiresParent,
    hasAppAccess: req.body.hasAppAccess ?? memberType.hasAppAccess,
  });
  res.json({ memberType });
});

router.delete('/member-types/:id', requirePermission('member_types.manage'), async (req, res) => {
  const memberType = await MemberType.findByPk(req.params.id);
  if (!memberType) return res.status(404).json({ message: 'Төрөл олдсонгүй.' });
  if (memberType.isSystem) return res.status(400).json({ message: 'Системийн төрөл устгах боломжгүй.' });
  await memberType.destroy();
  res.json({ ok: true });
});

router.get('/development-activities', requirePermission('activities.manage'), async (_req, res) => {
  const activities = await DevelopmentActivity.findAll({ order: [['sortOrder', 'ASC']] });
  res.json({ activities });
});

router.post('/development-activities', requirePermission('activities.manage'), async (req, res) => {
  const { name, description } = req.body || {};
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const activity = await DevelopmentActivity.create({
    name,
    slug: slugify(name),
    description,
    isSystem: false,
    sortOrder: 99,
  });
  res.status(201).json({ activity });
});

router.put('/development-activities/:id', requirePermission('activities.manage'), async (req, res) => {
  const activity = await DevelopmentActivity.findByPk(req.params.id);
  if (!activity) return res.status(404).json({ message: 'Activity олдсонгүй.' });
  await activity.update({
    name: req.body.name ?? activity.name,
    description: req.body.description ?? activity.description,
  });
  res.json({ activity });
});

router.delete('/development-activities/:id', requirePermission('activities.manage'), async (req, res) => {
  const activity = await DevelopmentActivity.findByPk(req.params.id);
  if (!activity) return res.status(404).json({ message: 'Activity олдсонгүй.' });
  if (activity.isSystem) return res.status(400).json({ message: 'Системийн activity устгах боломжгүй.' });
  await activity.destroy();
  res.json({ ok: true });
});

function uniqueIds(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((id) => String(id || '').trim()).filter(Boolean))];
}

async function sanitizeDivisionIds(ids) {
  const unique = uniqueIds(ids);
  if (!unique.length) return [];
  const rows = await Division.findAll({ where: { id: unique } });
  const valid = new Set(rows.map((row) => row.id));
  return unique.filter((id) => valid.has(id));
}

function serializeMatchType(row) {
  return {
    id: row.id,
    name: row.name,
    comment: row.comment,
    divisionIds: uniqueIds(row.divisionIds),
  };
}

async function setDivisionMatchTypes(divisionId, matchTypeIds) {
  const wanted = new Set(uniqueIds(matchTypeIds));
  const types = await MatchType.findAll();
  await Promise.all(types.map(async (type) => {
    const current = uniqueIds(type.divisionIds);
    const has = current.includes(divisionId);
    const should = wanted.has(type.id);
    if (has === should) return;
    const next = should
      ? [...current, divisionId]
      : current.filter((id) => id !== divisionId);
    await type.update({ divisionIds: next });
  }));
}

async function stripDivisionFromTypes(divisionId) {
  const types = await MatchType.findAll();
  await Promise.all(types.map(async (type) => {
    const current = uniqueIds(type.divisionIds);
    if (!current.includes(divisionId)) return;
    await type.update({ divisionIds: current.filter((id) => id !== divisionId) });
  }));
}

router.get('/match-types', requirePermission('match_types.manage'), async (_req, res) => {
  const matchTypes = await MatchType.findAll({ order: [['name', 'ASC']] });
  res.json({ matchTypes: matchTypes.map(serializeMatchType) });
});

router.post('/match-types', requirePermission('match_types.manage'), async (req, res) => {
  const { name, comment } = req.body || {};
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const divisionIds = await sanitizeDivisionIds(req.body?.divisionIds);
  const matchType = await MatchType.create({ name, comment, divisionIds });
  res.status(201).json({ matchType: serializeMatchType(matchType) });
});

router.put('/match-types/:id', requirePermission('match_types.manage'), async (req, res) => {
  const matchType = await MatchType.findByPk(req.params.id);
  if (!matchType) return res.status(404).json({ message: 'Match type олдсонгүй.' });
  const patch = {
    name: req.body.name ?? matchType.name,
    comment: req.body.comment ?? matchType.comment,
  };
  if ('divisionIds' in (req.body || {})) {
    patch.divisionIds = await sanitizeDivisionIds(req.body.divisionIds);
  }
  await matchType.update(patch);
  res.json({ matchType: serializeMatchType(matchType) });
});

router.delete('/match-types/:id', requirePermission('match_types.manage'), async (req, res) => {
  const matchType = await MatchType.findByPk(req.params.id);
  if (!matchType) return res.status(404).json({ message: 'Match type олдсонгүй.' });
  await matchType.destroy();
  res.json({ ok: true });
});

router.get('/divisions', requirePermission('divisions.manage'), async (_req, res) => {
  const divisions = await Division.findAll({ order: [['abbreviation', 'ASC']] });
  res.json({ divisions });
});

router.post('/divisions', requirePermission('divisions.manage'), async (req, res) => {
  const { abbreviation, name, description } = req.body || {};
  if (!abbreviation) return res.status(400).json({ message: 'Товчлол шаардлагатай.' });
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const division = await Division.create({ abbreviation, name, description });
  if (Array.isArray(req.body?.matchTypeIds)) {
    await setDivisionMatchTypes(division.id, req.body.matchTypeIds);
  }
  res.status(201).json({ division });
});

router.put('/divisions/:id', requirePermission('divisions.manage'), async (req, res) => {
  const division = await Division.findByPk(req.params.id);
  if (!division) return res.status(404).json({ message: 'Division олдсонгүй.' });
  await division.update({
    abbreviation: req.body.abbreviation ?? division.abbreviation,
    name: req.body.name ?? division.name,
    description: req.body.description ?? division.description,
  });
  if (Array.isArray(req.body?.matchTypeIds)) {
    await setDivisionMatchTypes(division.id, req.body.matchTypeIds);
  }
  res.json({ division });
});

router.delete('/divisions/:id', requirePermission('divisions.manage'), async (req, res) => {
  const division = await Division.findByPk(req.params.id);
  if (!division) return res.status(404).json({ message: 'Division олдсонгүй.' });
  await stripDivisionFromTypes(division.id);
  await division.destroy();
  res.json({ ok: true });
});

const categoryManage = requireAnyPermission('match_types.manage', 'divisions.manage');

router.get('/person-categories', categoryManage, async (_req, res) => {
  const categories = await ensurePersonCategories();
  res.json({ categories: categories.map(serializePersonCategory) });
});

router.post('/person-categories', categoryManage, async (req, res) => {
  const name = String(req.body?.name || '').trim();
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const maxOrder = await PersonCategory.max('sortOrder');
  const sortOrder = Number.isFinite(Number(req.body?.sortOrder))
    ? Number(req.body.sortOrder)
    : (Number(maxOrder) || 0) + 1;
  const code = String(req.body?.code || name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '') || `cat_${Date.now()}`;
  const category = await PersonCategory.create({
    code,
    name,
    comment: req.body?.comment || null,
    gender: req.body?.gender || null,
    ageRule: req.body?.ageRule || null,
    ageLimit: req.body?.ageLimit != null ? Number(req.body.ageLimit) : null,
    electCode: req.body?.electCode || null,
    fallbackCode: req.body?.fallbackCode || null,
    isSystem: false,
    sortOrder,
  });
  res.status(201).json({ category: serializePersonCategory(category) });
});

router.put('/person-categories/:id', categoryManage, async (req, res) => {
  const category = await PersonCategory.findByPk(req.params.id);
  if (!category) return res.status(404).json({ message: 'Категори олдсонгүй.' });
  const patch = {
    comment: req.body.comment ?? category.comment,
    sortOrder: req.body.sortOrder != null && Number.isFinite(Number(req.body.sortOrder))
      ? Number(req.body.sortOrder)
      : category.sortOrder,
  };
  if (!category.isSystem) {
    const name = req.body.name != null ? String(req.body.name).trim() : category.name;
    if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
    patch.name = name;
    patch.gender = req.body.gender ?? category.gender;
    patch.ageRule = req.body.ageRule ?? category.ageRule;
    patch.ageLimit = req.body.ageLimit != null ? Number(req.body.ageLimit) : category.ageLimit;
    patch.electCode = req.body.electCode ?? category.electCode;
    patch.fallbackCode = req.body.fallbackCode ?? category.fallbackCode;
  }
  await category.update(patch);
  res.json({ category: serializePersonCategory(category) });
});

router.delete('/person-categories/:id', categoryManage, async (req, res) => {
  const category = await PersonCategory.findByPk(req.params.id);
  if (!category) return res.status(404).json({ message: 'Категори олдсонгүй.' });
  if (category.isSystem) return res.status(400).json({ message: 'IPSC дүрмийн категорийг устгах боломжгүй.' });
  await category.destroy();
  res.json({ ok: true });
});

const levelManage = requireAnyPermission('competition_levels.manage', 'competitions.manage');

function parseLevelRank(value, fallback = 1) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return fallback;
  return Math.min(5, Math.round(n));
}

router.get('/competition-levels', levelManage, async (_req, res) => {
  const levels = await CompetitionLevel.findAll({ order: [['sortOrder', 'ASC'], ['rank', 'ASC'], ['name', 'ASC']] });
  res.json({ levels });
});

router.post('/competition-levels', levelManage, async (req, res) => {
  const name = String(req.body?.name || '').trim();
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const rank = parseLevelRank(req.body?.rank, 1);
  const sortOrder = Number.isFinite(Number(req.body?.sortOrder)) ? Number(req.body.sortOrder) : rank;
  const level = await CompetitionLevel.create({ name, rank, sortOrder });
  res.status(201).json({ level });
});

router.put('/competition-levels/:id', levelManage, async (req, res) => {
  const level = await CompetitionLevel.findByPk(req.params.id);
  if (!level) return res.status(404).json({ message: 'Түвшин олдсонгүй.' });
  const name = req.body.name != null ? String(req.body.name).trim() : level.name;
  if (!name) return res.status(400).json({ message: 'Нэр шаардлагатай.' });
  const rank = req.body.rank != null ? parseLevelRank(req.body.rank, level.rank) : level.rank;
  const sortOrder = req.body.sortOrder != null && Number.isFinite(Number(req.body.sortOrder))
    ? Number(req.body.sortOrder)
    : level.sortOrder;
  await level.update({ name, rank, sortOrder });
  await Competition.update({ level: name }, { where: { competitionLevelId: level.id } });
  res.json({ level });
});

router.delete('/competition-levels/:id', levelManage, async (req, res) => {
  const level = await CompetitionLevel.findByPk(req.params.id);
  if (!level) return res.status(404).json({ message: 'Түвшин олдсонгүй.' });
  await Competition.update({ competitionLevelId: null }, { where: { competitionLevelId: level.id } });
  await level.destroy();
  res.json({ ok: true });
});

router.get('/staff', requirePermission('staff.manage'), async (_req, res) => {
  const staff = await Admin.findAll({ include: [Role], order: [['createdAt', 'DESC']] });
  res.json({ staff: staff.map(serializeAdmin) });
});

router.post('/staff', requirePermission('staff.manage'), async (req, res) => {
  const { name, email, password, roleId } = req.body || {};
  if (!name || !email || !password || !roleId) {
    return res.status(400).json({ message: 'Нэр, имэйл, нууц үг, төрөл шаардлагатай.' });
  }
  const assigned = await Role.findByPk(roleId);
  if (!assigned || assigned.kind !== 'admin') {
    return res.status(400).json({ message: 'Зөвхөн админ төрөл онооно.' });
  }
  const exists = await Admin.findOne({ where: { email } });
  if (exists) return res.status(400).json({ message: 'Имэйл бүртгэлтэй.' });
  const admin = await Admin.create({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
    roleId,
  });
  const created = await Admin.findByPk(admin.id, { include: [Role] });
  res.status(201).json({ admin: serializeAdmin(created) });
});

router.put('/staff/:id', requirePermission('staff.manage'), async (req, res) => {
  const admin = await Admin.findByPk(req.params.id);
  if (!admin) return res.status(404).json({ message: 'Админ олдсонгүй.' });
  const data = {};
  if (req.body.name) data.name = req.body.name;
  if (req.body.email) data.email = req.body.email;
  if (req.body.roleId) {
    const assigned = await Role.findByPk(req.body.roleId);
    if (!assigned || assigned.kind !== 'admin') {
      return res.status(400).json({ message: 'Зөвхөн админ төрөл онооно.' });
    }
    data.roleId = req.body.roleId;
  }
  if (req.body.password) data.passwordHash = await bcrypt.hash(req.body.password, 10);
  await admin.update(data);
  const updated = await Admin.findByPk(admin.id, { include: [Role] });
  res.json({ admin: serializeAdmin(updated) });
});

router.delete('/staff/:id', requirePermission('staff.manage'), async (req, res) => {
  if (req.params.id === req.admin.id) {
    return res.status(400).json({ message: 'Өөрийгөө устгах боломжгүй.' });
  }
  const admin = await Admin.findByPk(req.params.id);
  if (!admin) return res.status(404).json({ message: 'Админ олдсонгүй.' });
  await admin.destroy();
  res.json({ ok: true });
});

module.exports = router;
