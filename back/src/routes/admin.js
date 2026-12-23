const express = require("express");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const {
  sequelize,
  Role,
  Member,
  MemberType,
  DevelopmentActivity,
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
  Attendance,
  Setting,
  Division,
  MatchType,
  CompetitionLevel,
  Parent,
} = require("../models");
const { requireAdmin, requirePermission } = require("../middleware/auth");
const { loadClubStatus } = require("../services/clubStatus");
const {
  normalizeBranding,
  serializeBranding,
} = require("../services/branding");
const { notifyClubStatus } = require("../services/clubNotify");
const { notifyPublishedNotice } = require("../services/noticeNotify");
const { broadcastToMembers } = require("../services/pushBroadcast");
const {
  startOfClubDay,
  clubDateKey,
  normalizeClubHours,
  normalizeClubDates,
  normalizeDateKey,
  parseClubDateTime,
} = require("../domain/club");
const { attendanceHours, GATE_PREFIX } = require("../domain/attendance");
const {
  applyGate,
  openSession,
  serializeSession,
  checkOutAllPresent,
  checkOut,
} = require("../services/attendanceService");
const {
  loadClubLocation,
  saveClubLocation,
} = require("../services/clubGate");
const {
  serializeMember,
  serializeProduct,
  serializeCompetition,
  competitionMatchTypeIds,
  serializeRegistration,
  serializeTraining,
  serializeNotice,
} = require("../utils/helpers");
const {
  serializeOrder,
  serializePayment,
  syncMostPayment,
  refreshPendingPayments,
} = require("../services/orderCheckout");
const {
  uniqueSlug,
  assertValidParent,
  decorateCategories,
  applyCategoryOrder,
} = require("../services/productCategoryService");
const {
  nextStudentCode,
  applyMemberProgression,
} = require("../services/memberProgression");
const { randomUUID } = require("crypto");
const { toDelta, isNonMemberType } = require("../domain/membership");
const { normalizeMemberTypeIds } = require("../domain/notices");
const { toDateOnly, membershipDates } = require("../domain/dates");
const { competitionLookupInclude, resolveCompetitionStatus } = require("../domain/competitions");
const { sanitizeFeeSchedule } = require("../domain/fees");
const {
  applyPersonCategoryFields,
  ensurePersonCategories,
  serializePersonCategory,
  filterCompetitionDivisionIds,
} = require("../domain/personCategories");
const { resolveMemberNames } = require("../domain/names");
const { deleteMember, deleteMembers } = require("../services/memberDelete");
const { applyMemberParentMode } = require("../services/memberParent");
const {
  developmentActivitiesInclude,
  normalizeActivityIds,
  setMemberActivities,
} = require("../services/memberActivities");

const memberIncludes = [
  MemberType,
  DevelopmentActivity,
  developmentActivitiesInclude(),
  { model: Member, as: "parent" },
  { model: Parent, as: "parentAccount" },
  { model: Parent, as: "parentProfile" },
];
const {
  grantMembersExperience: grantPoints,
  recordAbsoluteChange,
  listPointHistory,
} = require("../services/pointLedger");

const COMPETITION_FIELDS = [
  "title",
  "subtitle",
  "eventDate",
  "eventEndDate",
  "registrationOpenAt",
  "registrationCloseAt",
  "location",
  "organizer",
  "imageUrl",
  "capacity",
  "fee",
  "feeSchedule",
  "level",
  "competitionLevelId",
  "stageCount",
  "minShots",
  "stages",
  "matchTypeId",
  "matchTypeIds",
  "divisionIds",
  "categories",
  "divisionCategories",
  "squads",
  "schedule",
  "about",
  "prizes",
  "rules",
  "requirements",
  "refundPolicy",
  "extraInfo",
  "mdName",
  "mdPhone",
  "mdEmail",
  "squadCapacity",
  "squadsPerShift",
  "lateRegistrationNote",
  "facts",
  "tags",
  "status",
];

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

async function serializeCompetitionAdmin(competition, req, extra = {}) {
  const [divisions, matchTypes, joined] = await Promise.all([
    loadCompetitionDivisions(competition),
    extra.matchTypes
      ? Promise.resolve(extra.matchTypes)
      : loadCompetitionMatchTypes(competition),
    extra.joined ??
      Registration.count({
        where: {
          competitionId: competition.id,
          status: { [Op.ne]: "cancelled" },
        },
      }),
  ]);
  return serializeCompetition(competition, req, {
    ...extra,
    joined,
    matchTypes,
    divisions: divisions.map((d) => ({
      id: d.id,
      abbreviation: d.abbreviation,
      name: d.name,
      description: d.description,
    })),
  });
}

const router = express.Router();
router.use(requireAdmin);

router.get("/lookups", async (_req, res) => {
  const [
    roles,
    memberTypes,
    activities,
    divisions,
    matchTypes,
    competitionLevels,
    personCategories,
  ] = await Promise.all([
    Role.findAll({ where: { kind: "admin" }, order: [["sortOrder", "ASC"]] }),
    MemberType.findAll({ order: [["sortOrder", "ASC"]] }),
    DevelopmentActivity.findAll({ order: [["sortOrder", "ASC"]] }),
    Division.findAll({ order: [["abbreviation", "ASC"]] }),
    MatchType.findAll({ order: [["name", "ASC"]] }),
    CompetitionLevel.findAll({
      order: [
        ["sortOrder", "ASC"],
        ["rank", "ASC"],
        ["name", "ASC"],
      ],
    }),
    ensurePersonCategories(),
  ]);
  res.json({
    roles,
    memberTypes,
    activities,
    divisions,
    matchTypes: matchTypes.map((type) => ({
      id: type.id,
      name: type.name,
      comment: type.comment,
      divisionIds: Array.isArray(type.divisionIds)
        ? [
            ...new Set(
              type.divisionIds
                .map((id) => String(id || "").trim())
                .filter(Boolean),
            ),
          ]
        : [],
    })),
    competitionLevels,
    personCategories: personCategories.map(serializePersonCategory),
    nextMemberCode: await nextStudentCode(),
  });
});

function pick(body, keys) {
  const out = {};
  for (const key of keys) {
    if (body[key] !== undefined) out[key] = body[key];
  }
  return out;
}

const COMPETITION_DATE_FIELDS = [
  "eventDate",
  "eventEndDate",
  "registrationOpenAt",
  "registrationCloseAt",
];
const COMPETITION_DATETIME_FIELDS = new Set([
  "registrationOpenAt",
  "registrationCloseAt",
]);

function stageNameOf(stages, number) {
  const stage = (stages || []).find(
    (row) => Number(row.number) === Number(number),
  );
  return (stage && String(stage.name || "").trim()) || `Stage ${number}`;
}

function scheduleFromSquads(squads, stages) {
  const byDate = new Map();
  for (const squad of squads || []) {
    const key = String(squad.date || "");
    const rows = byDate.get(key) || [];
    rows.push(squad);
    byDate.set(key, rows);
  }
  const keys = [...byDate.keys()].sort((a, b) => {
    if (!a) return 1;
    if (!b) return -1;
    return a.localeCompare(b);
  });
  return keys.map((date) => {
    const rows = byDate.get(date) || [];
    const stageNumbers = [
      ...new Set(rows.flatMap((row) => row.stageNumbers || [])),
    ].sort((a, b) => a - b);
    return {
      day: rows.find((row) => row.dayLabel)?.dayLabel || "",
      date,
      squads: rows.map((row) => row.label).join(", "),
      stages: stageNumbers.map((n) => stageNameOf(stages, n)).join(", "),
    };
  });
}

function sanitizeSquads(squads, stages) {
  const validNumbers = new Set(
    (stages || []).map((row) => Number(row.number)).filter((n) => n > 0),
  );
  const cleaned = (Array.isArray(squads) ? squads : [])
    .filter((row) => row && String(row.label || "").trim())
    .map((row) => {
      const stageNumbers = [
        ...new Set(
          (Array.isArray(row.stageNumbers) ? row.stageNumbers : [])
            .map((n) => Number(n))
            .filter(
              (n) => n > 0 && (!validNumbers.size || validNumbers.has(n)),
            ),
        ),
      ].sort((a, b) => a - b);
      const capacity = Math.min(
        500,
        Math.max(1, Math.round(Number(row.capacity) || 0)),
      );
      return {
        label: String(row.label || "").trim(),
        dayLabel: String(row.dayLabel || "").trim(),
        date: String(row.date || "").trim(),
        timeStart: String(row.timeStart || "").trim(),
        timeEnd: String(row.timeEnd || "").trim(),
        finalDayStart: String(row.finalDayStart || "").trim(),
        finalDayEnd: String(row.finalDayEnd || "").trim(),
        stageNumbers,
        capacity: capacity || 8,
      };
    });
  const seenByLabel = new Map();
  const uniqueStages = cleaned.map((row) => {
    const key = row.label.toLowerCase();
    const seen = seenByLabel.get(key) || new Set();
    const stageNumbers = row.stageNumbers.filter((n) => {
      if (seen.has(n)) return false;
      seen.add(n);
      return true;
    });
    seenByLabel.set(key, seen);
    return { ...row, stageNumbers };
  });
  const capacityByLabel = new Map();
  for (const row of uniqueStages) {
    const key = row.label.toLowerCase();
    if (!capacityByLabel.has(key)) capacityByLabel.set(key, row.capacity);
  }
  const uniqueDates = [
    ...new Set(uniqueStages.map((row) => row.date).filter(Boolean)),
  ].sort();
  return uniqueStages.map((row) => ({
    ...row,
    capacity: capacityByLabel.get(row.label.toLowerCase()) || row.capacity,
    dayLabel: row.date
      ? `Day ${uniqueDates.indexOf(row.date) + 1}`
      : row.dayLabel,
  }));
}

function sanitizeCompetitionInput(body) {
  const out = pick(body || {}, COMPETITION_FIELDS);
  for (const key of COMPETITION_DATE_FIELDS) {
    if (!(key in out)) continue;
    const value = out[key];
    if (value === "" || value === null || value === "Invalid date") {
      out[key] = null;
      continue;
    }
    if (COMPETITION_DATETIME_FIELDS.has(key)) {
      out[key] = parseClubDateTime(value);
      continue;
    }
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) out[key] = null;
  }
  if (Array.isArray(out.matchTypeIds)) {
    out.matchTypeIds = [
      ...new Set(
        out.matchTypeIds.map((id) => String(id || "").trim()).filter(Boolean),
      ),
    ];
    out.matchTypeId = out.matchTypeIds[0] || null;
  } else if (out.matchTypeId === "") {
    out.matchTypeId = null;
  }
  if (out.competitionLevelId === "") out.competitionLevelId = null;
  if ("feeSchedule" in out)
    out.feeSchedule = sanitizeFeeSchedule(out.feeSchedule);
  if (Array.isArray(out.stages)) {
    out.stages = out.stages
      .filter((row) => row && typeof row === "object")
      .map((row, index) => ({
        number: index + 1,
        name:
          String(row.name || `Stage ${index + 1}`).trim() ||
          `Stage ${index + 1}`,
        minShots: Math.max(0, Math.round(Number(row.minShots) || 0)),
      }));
    out.stageCount = out.stages.length;
    out.minShots = out.stages.reduce(
      (sum, row) => sum + (Number(row.minShots) || 0),
      0,
    );
  }
  if (Array.isArray(out.squads)) {
    out.squads = sanitizeSquads(out.squads, out.stages);
    out.schedule = scheduleFromSquads(out.squads, out.stages || []);
  }
  out.status = resolveCompetitionStatus(out);
  return out;
}

async function applyMatchTypeFields(out) {
  if (!Array.isArray(out.matchTypeIds)) return out;
  const ids = out.matchTypeIds;
  if (!ids.length) {
    out.matchTypeId = null;
    out.subtitle = "";
    return out;
  }
  const types = await MatchType.findAll({ where: { id: ids } });
  const valid = new Set(types.map((type) => type.id));
  out.matchTypeIds = ids.filter((id) => valid.has(id));
  out.matchTypeId = out.matchTypeIds[0] || null;
  const order = new Map(out.matchTypeIds.map((id, i) => [id, i]));
  out.subtitle = types
    .filter((type) => valid.has(type.id))
    .sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99))
    .map((type) => type.name)
    .join(" · ");
  return out;
}

async function applyCompetitionLevelFields(out) {
  if (out.competitionLevelId) {
    const row = await CompetitionLevel.findByPk(out.competitionLevelId);
    if (!row) {
      out.competitionLevelId = null;
      return out;
    }
    out.level = row.name;
    return out;
  }
  if (out.level) {
    const row = await CompetitionLevel.findOne({ where: { name: out.level } });
    if (row) {
      out.competitionLevelId = row.id;
      out.level = row.name;
    }
  } else {
    out.competitionLevelId = null;
  }
  return out;
}

const competitionIncludes = competitionLookupInclude({
  MatchType,
  CompetitionLevel,
});

router.get(
  "/dashboard",
  requirePermission("dashboard.view"),
  async (_req, res) => {
    const [
      members,
      products,
      competitions,
      orders,
      attendanceToday,
      walletSum,
    ] = await Promise.all([
      Member.count(),
      Product.count(),
      Competition.count(),
      Order.count(),
      Attendance.count({
        distinct: true,
        col: "memberId",
        where: { createdAt: { [Op.gte]: startOfClubDay() } },
      }),
      Member.sum("walletBalance"),
    ]);
    const recentMembers = await Member.findAll({
      order: [["createdAt", "DESC"]],
      limit: 5,
    });
    const recentOrders = await Order.findAll({
      include: [{ model: Member }, { model: OrderItem, as: "items" }],
      order: [["createdAt", "DESC"]],
      limit: 5,
    });
    res.json({
      stats: {
        members,
        products,
        competitions,
        orders,
        attendanceToday,
        walletSum: walletSum || 0,
      },
      recentMembers,
      recentOrders,
    });
  },
);

async function serializeSettings(req) {
  const rows = await Setting.findAll();
  const settings = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  const live = await loadClubStatus();
  settings.club = {
    ...live,
    history: Array.isArray(settings.club_open_history)
      ? settings.club_open_history
      : [],
  };
  settings.branding = serializeBranding(settings.branding, req);
  settings.clubLocation = await loadClubLocation();
  return settings;
}

router.get(
  "/settings",
  requirePermission("settings.manage"),
  async (req, res) => {
    res.json({ settings: await serializeSettings(req) });
  },
);

router.put(
  "/settings",
  requirePermission("settings.manage"),
  async (req, res) => {
    const entries = Object.entries(req.body || {});
    let closedPresentCount = 0;
    for (const [key, value] of entries) {
      if (key === "club" && value && typeof value === "object") {
        const current = await Setting.findByPk("club");
        const logRow = await Setting.findByPk("club_open_history");
        const prev = current?.value || {
          open: true,
          todayCount: 0,
          capacity: 40,
        };
        const history = Array.isArray(logRow?.value) ? logRow.value : [];
        const next = {
          open: value.open ?? prev.open,
          capacity: value.capacity ?? prev.capacity,
          hours: normalizeClubHours(
            value.hours ?? value.weeklyHours ?? prev.hours,
          ),
          dates: normalizeClubDates(value.dates ?? prev.dates, {
            fromDate: clubDateKey(),
          }),
        };
        const openChanged = Boolean(prev.open) !== Boolean(next.open);
        if (openChanged) {
          await Setting.upsert({
            key: "club_open_history",
            value: [
              {
                id: require("crypto").randomUUID(),
                open: Boolean(next.open),
                adminId: req.admin.id,
                adminName: req.admin.name,
                at: new Date().toISOString(),
              },
              ...history,
            ].slice(0, 100),
          });
        }
        await Setting.upsert({ key: "club", value: next });
        if (openChanged) {
          try {
            if (!next.open) {
              const closed = await checkOutAllPresent();
              closedPresentCount = closed.length;
              await notifyClubStatus(false, {
                memberIds: closed.map((row) => row.memberId),
              });
            } else {
              await notifyClubStatus(true);
            }
          } catch (err) {
            console.error("FCM: club notify failed", err);
          }
        }
        continue;
      }
      if (key === "branding" && value && typeof value === "object") {
        await Setting.upsert({
          key: "branding",
          value: normalizeBranding(value),
        });
        continue;
      }
      if (key === "clubLocation" && value && typeof value === "object") {
        await saveClubLocation(value);
        continue;
      }
      await Setting.upsert({ key, value });
    }
    res.json({
      settings: await serializeSettings(req),
      closedPresentCount,
    });
  },
);

router.get("/members", requirePermission("members.view"), async (req, res) => {
  const q = req.query.q;
  const where = q
    ? {
        [Op.or]: [
          { name: { [Op.iLike]: `%${q}%` } },
          { firstName: { [Op.iLike]: `%${q}%` } },
          { lastName: { [Op.iLike]: `%${q}%` } },
          { username: { [Op.iLike]: `%${q}%` } },
          { memberCode: { [Op.iLike]: `%${q}%` } },
          { phone: { [Op.iLike]: `%${q}%` } },
        ],
      }
    : undefined;
  const [members, matchTypes] = await Promise.all([
    Member.findAll({
      where,
      include: memberIncludes,
      order: [["createdAt", "DESC"]],
    }),
    MatchType.findAll({ order: [["name", "ASC"]] }),
  ]);
  res.json({
    members: members.map((m) => serializeMember(m, req, { matchTypes })),
  });
});

router.post(
  "/members",
  requirePermission("members.create"),
  async (req, res) => {
    const {
      name,
      firstName,
      lastName,
      username,
      memberCode,
      phone,
      email,
      birthday,
      gender,
      classification,
      motto,
      rank,
      competitionCount,
      validFrom,
      validTo,
      status,
      walletBalance,
      memberTypeId,
      developmentActivityId,
      parentId,
      parentAccountId,
      parentName,
      parentPhone,
      parentEmail,
      avatarUrl,
      password,
    } = req.body || {};
    const names = resolveMemberNames({ firstName, lastName, name });
    if (!names.name)
      return res.status(400).json({ message: "Нэр шаардлагатай." });
    const loginName = String(username || "")
      .trim()
      .toLowerCase();
    if (!loginName)
      return res.status(400).json({ message: "Нэвтрэх нэр шаардлагатай." });
    const usernameTaken = await Member.findOne({
      where: { username: loginName },
    });
    if (usernameTaken)
      return res.status(400).json({ message: "Энэ нэвтрэх нэр бүртгэлтэй." });
    const studentType = await MemberType.findOne({
      where: { slug: "student-member" },
    });
    const resolvedTypeId = memberTypeId || studentType?.id || null;
    const type = resolvedTypeId
      ? await MemberType.findByPk(resolvedTypeId)
      : null;
    const code = String(memberCode || "").trim() || null;
    if (code) {
      const exists = await Member.findOne({ where: { memberCode: code } });
      if (exists)
        return res.status(400).json({ message: "Энэ гишүүний ID бүртгэлтэй." });
    }
    if (type?.requiresParent && !parentAccountId && !parentId && !parentName) {
      return res
        .status(400)
        .json({ message: "Junior гишүүнд эцэг/эх сонгоно уу." });
    }
    const parentAccount = parentAccountId
      ? await Parent.findByPk(parentAccountId)
      : null;
    if (parentAccountId && !parentAccount)
      return res.status(400).json({ message: "Эцэг/эх олдсонгүй." });
    const dates = membershipDates(validFrom, validTo);
    const activityIds = normalizeActivityIds(
      req.body?.developmentActivityIds,
      developmentActivityId,
    );
    const progression = await applyMemberProgression(
      {
        xp: 0,
        rp: 0,
        memberTypeId: resolvedTypeId,
        parentAccountId: parentAccount?.id || parentAccountId || null,
        parentId: parentId || null,
      },
      { syncType: false },
    );
    const member = await Member.create({
      name: names.name,
      firstName: names.firstName,
      lastName: names.lastName,
      username: loginName,
      memberCode: code,
      pinHash: await bcrypt.hash(code || randomUUID(), 10),
      passwordHash: password ? await bcrypt.hash(String(password), 10) : null,
      phone,
      email: email || null,
      birthday: toDateOnly(birthday, null),
      gender: gender || null,
      classification: classification || null,
      motto,
      xp: progression.xp,
      rp: progression.rp,
      level: type?.level ?? progression.level,
      rank: rank ?? 0,
      competitionCount: competitionCount ?? 0,
      validFrom: dates.validFrom,
      validTo: dates.validTo,
      status: type?.isInactive ? "inactive" : status || "active",
      walletBalance: walletBalance ?? 0,
      memberTypeId: progression.memberTypeId,
      developmentActivityId: activityIds[0] || null,
      parentId: null,
      parentAccountId: parentAccount?.id || null,
      parentName: parentAccount?.name || parentName || null,
      parentPhone: parentAccount?.phone || parentPhone || null,
      parentEmail: parentAccount?.email || parentEmail || null,
      avatarUrl,
    });
    await setMemberActivities(member, activityIds);
    if (req.body?.parentMode === true) {
      try {
        await applyMemberParentMode(member, true);
      } catch (err) {
        return res.status(err.status || 400).json({ message: err.message });
      }
    }
    const created = await Member.findByPk(member.id, {
      include: memberIncludes,
    });
    await recordAbsoluteChange(created, {
      prevXp: 0,
      prevRp: 0,
      source: "opening",
      title: "Эхний үлдэгдэл",
    });
    res.status(201).json({ member: serializeMember(created, req) });
  },
);

router.post(
  "/members/add-xp",
  requirePermission("members.update"),
  async (req, res) => {
    const ids = Array.isArray(req.body?.memberIds) ? req.body.memberIds : [];
    const uniqueIds = [...new Set(ids.map(String).filter(Boolean))];
    const xp = toDelta(req.body?.xp);
    const rp = toDelta(req.body?.rp);
    const matchTypeId = String(req.body?.matchTypeId || "").trim() || null;
    if (!uniqueIds.length)
      return res.status(400).json({ message: "Гишүүн сонгоно уу." });
    if (uniqueIds.length > 500)
      return res
        .status(400)
        .json({ message: "Хамгийн ихдээ 500 гишүүн сонгоно уу." });
    if (xp < 0)
      return res.status(400).json({ message: "XP зөвхөн нэмэгдэнэ." });
    if (xp === 0 && rp === 0)
      return res.status(400).json({ message: "XP эсвэл RP оруулна уу." });
    if (rp !== 0) {
      if (!matchTypeId)
        return res
          .status(400)
          .json({ message: "RP-д тоглолтын төрөл сонгоно уу." });
      const matchType = await MatchType.findByPk(matchTypeId);
      if (!matchType)
        return res.status(400).json({ message: "Тоглолтын төрөл олдсонгүй." });
    }

    const updated = await sequelize.transaction(async (t) => {
      const members = await grantPoints(
        uniqueIds,
        { xp, rp },
        {
          transaction: t,
          source: xp && !rp ? "admin" : rp && !xp ? "rating" : "admin",
          title: req.body?.title,
          note: req.body?.note,
          matchTypeId,
        },
      );
      if (!members.length) return [];
      return Member.findAll({
        where: { id: members.map((m) => m.id) },
        include: memberIncludes,
        transaction: t,
      });
    });
    if (!updated.length)
      return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    res.json({ members: updated.map((m) => serializeMember(m, req)) });
  },
);

router.post(
  "/members/bulk-status",
  requirePermission("members.update"),
  async (req, res) => {
    const ids = Array.isArray(req.body?.memberIds) ? req.body.memberIds : [];
    const uniqueIds = [...new Set(ids.map(String).filter(Boolean))];
    const status = String(req.body?.status || "").trim();
    if (!uniqueIds.length)
      return res.status(400).json({ message: "Гишүүн сонгоно уу." });
    if (uniqueIds.length > 500)
      return res
        .status(400)
        .json({ message: "Хамгийн ихдээ 500 гишүүн сонгоно уу." });
    if (status !== "active" && status !== "inactive")
      return res.status(400).json({ message: "Төлөв буруу." });

    const members = await Member.findAll({
      where: { id: uniqueIds },
      attributes: ["id"],
    });
    if (!members.length)
      return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    const foundIds = members.map((m) => m.id);
    await Member.update({ status }, { where: { id: foundIds } });
    res.json({ ok: true, updated: foundIds.length, status });
  },
);

router.post(
  "/members/bulk-delete",
  requirePermission("members.delete"),
  async (req, res) => {
    const ids = Array.isArray(req.body?.memberIds) ? req.body.memberIds : [];
    const uniqueIds = [...new Set(ids.map(String).filter(Boolean))];
    if (!uniqueIds.length)
      return res.status(400).json({ message: "Гишүүн сонгоно уу." });
    if (uniqueIds.length > 500)
      return res
        .status(400)
        .json({ message: "Хамгийн ихдээ 500 гишүүн сонгоно уу." });
    const deleted = await deleteMembers(uniqueIds);
    if (!deleted) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    res.json({ ok: true, deleted });
  },
);

router.get(
  "/members/:id",
  requirePermission("members.view"),
  async (req, res) => {
    const member = await Member.findByPk(req.params.id, {
      include: memberIncludes,
    });
    if (!member) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    const [transactions, orders, registrations, attendance, points] =
      await Promise.all([
        Transaction.findAll({
          where: { memberId: member.id },
          order: [["createdAt", "DESC"]],
        }),
        Order.findAll({
          where: { memberId: member.id },
          include: [{ model: OrderItem, as: "items" }, Payment],
          order: [["createdAt", "DESC"]],
        }),
        Registration.findAll({
          where: { memberId: member.id },
          include: [Competition],
        }),
        Attendance.findAll({
          where: { memberId: member.id },
          order: [["createdAt", "DESC"]],
          limit: 20,
        }),
        listPointHistory(member),
      ]);
    const matchTypes = await MatchType.findAll({ order: [["name", "ASC"]] });
    res.json({
      member: serializeMember(member, req, { matchTypes }),
      transactions,
      orders: orders.map((order) => serializeOrder(order, req)),
      registrations,
      attendance,
      points,
    });
  },
);

router.get(
  "/members/:id/points",
  requirePermission("members.view"),
  async (req, res) => {
    const member = await Member.findByPk(req.params.id);
    if (!member) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    res.json(
      await listPointHistory(member, {
        kind: req.query.kind,
        matchTypeId: req.query.matchTypeId,
      }),
    );
  },
);

router.put(
  "/members/:id",
  requirePermission("members.update"),
  async (req, res) => {
    const member = await Member.findByPk(req.params.id);
    if (!member) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    const data = pick(req.body, [
      "name",
      "firstName",
      "lastName",
      "username",
      "memberCode",
      "phone",
      "email",
      "birthday",
      "gender",
      "classification",
      "motto",
      "rank",
      "competitionCount",
      "validFrom",
      "validTo",
      "status",
      "walletBalance",
      "avatarUrl",
      "memberTypeId",
      "developmentActivityId",
      "parentId",
      "parentAccountId",
      "parentName",
      "parentPhone",
      "parentEmail",
    ]);
    if ("firstName" in data || "lastName" in data || "name" in data) {
      const names = resolveMemberNames({
        firstName: "firstName" in data ? data.firstName : member.firstName,
        lastName: "lastName" in data ? data.lastName : member.lastName,
        name: "name" in data ? data.name : member.name,
      });
      if (!names.name)
        return res.status(400).json({ message: "Нэр шаардлагатай." });
      data.firstName = names.firstName;
      data.lastName = names.lastName;
      data.name = names.name;
    }
    if ("birthday" in data) data.birthday = toDateOnly(data.birthday, null);
    if ("validFrom" in data || "validTo" in data) {
      const dates = membershipDates(
        "validFrom" in data ? data.validFrom : member.validFrom,
        "validTo" in data ? data.validTo : member.validTo,
      );
      data.validFrom = dates.validFrom;
      data.validTo = dates.validTo;
    }
    if (data.memberTypeId) {
      const type = await MemberType.findByPk(data.memberTypeId);
      if (type?.isInactive) data.status = "inactive";
      if (
        type?.requiresParent &&
        !data.parentAccountId &&
        !data.parentId &&
        !data.parentName &&
        !member.parentAccountId
      ) {
        return res
          .status(400)
          .json({ message: "Junior гишүүнд эцэг/эх сонгоно уу." });
      }
      if (type && type.level != null) data.level = type.level;
      else if (isNonMemberType(type) || type?.slug === "student-member")
        data.level = 0;
    }
    if (data.parentAccountId) {
      const parentAccount = await Parent.findByPk(data.parentAccountId);
      if (!parentAccount)
        return res.status(400).json({ message: "Эцэг/эх олдсонгүй." });
      data.parentId = null;
      data.parentName = parentAccount.name;
      data.parentPhone = parentAccount.phone;
      data.parentEmail = parentAccount.email;
    } else if (data.parentAccountId === null || data.parentAccountId === "") {
      data.parentAccountId = null;
      data.parentId = null;
      data.parentName = null;
      data.parentPhone = null;
      data.parentEmail = null;
    }
    if (data.username !== undefined) {
      const loginName = String(data.username || "")
        .trim()
        .toLowerCase();
      if (!loginName)
        return res.status(400).json({ message: "Нэвтрэх нэр шаардлагатай." });
      const usernameTaken = await Member.findOne({
        where: { username: loginName, id: { [Op.ne]: member.id } },
      });
      if (usernameTaken)
        return res.status(400).json({ message: "Энэ нэвтрэх нэр бүртгэлтэй." });
      data.username = loginName;
    }
    if (data.memberCode !== undefined) {
      const nextCode = String(data.memberCode || "").trim() || null;
      if (nextCode) {
        const codeTaken = await Member.findOne({
          where: { memberCode: nextCode, id: { [Op.ne]: member.id } },
        });
        if (codeTaken)
          return res
            .status(400)
            .json({ message: "Энэ гишүүний ID бүртгэлтэй." });
        let pinMatchesCode = false;
        try {
          pinMatchesCode =
            Boolean(member.pinHash) &&
            (await bcrypt.compare(nextCode, member.pinHash));
        } catch {
          pinMatchesCode = false;
        }
        if (!pinMatchesCode) data.pinHash = await bcrypt.hash(nextCode, 10);
      }
      data.memberCode = nextCode;
    }
    const password = String(req.body?.password || "").trim();
    if (password) data.passwordHash = await bcrypt.hash(password, 10);
    const activityIds =
      req.body?.developmentActivityIds !== undefined ||
      "developmentActivityId" in data
        ? normalizeActivityIds(
            req.body?.developmentActivityIds,
            data.developmentActivityId,
          )
        : null;
    if (activityIds) data.developmentActivityId = activityIds[0] || null;
    await member.update(data);
    if (activityIds) await setMemberActivities(member, activityIds);
    if (req.body?.parentMode === true || req.body?.parentMode === false) {
      try {
        await member.reload();
        await applyMemberParentMode(member, req.body.parentMode === true);
      } catch (err) {
        return res.status(err.status || 400).json({ message: err.message });
      }
    }
    const updated = await Member.findByPk(member.id, {
      include: memberIncludes,
    });
    res.json({ member: serializeMember(updated, req) });
  },
);

router.delete(
  "/members/:id",
  requirePermission("members.delete"),
  async (req, res) => {
    const member = await Member.findByPk(req.params.id);
    if (!member) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    await deleteMember(member);
    res.json({ ok: true });
  },
);

router.post(
  "/members/:id/topup",
  requirePermission("members.topup"),
  async (req, res) => {
    const amount = Number(req.body?.amount || 0);
    if (amount <= 0) return res.status(400).json({ message: "Дүн буруу." });
    const member = await Member.findByPk(req.params.id);
    if (!member) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    await sequelize.transaction(async (t) => {
      await member.increment("walletBalance", { by: amount, transaction: t });
      await Transaction.create(
        {
          memberId: member.id,
          title: "Wallet цэнэглэл",
          amount,
          kind: "topup",
        },
        { transaction: t },
      );
    });
    await member.reload();
    res.json({ member: serializeMember(member, req) });
  },
);

router.get(
  "/product-categories",
  requirePermission("products.view"),
  async (_req, res) => {
    const categories = await ProductCategory.findAll({
      order: [
        ["sortOrder", "ASC"],
        ["createdAt", "ASC"],
      ],
    });
    const counts = await Product.findAll({
      attributes: [
        "category",
        [sequelize.fn("COUNT", sequelize.col("id")), "count"],
      ],
      group: ["category"],
      raw: true,
    });
    const map = Object.fromEntries(
      counts.map((c) => [c.category, Number(c.count)]),
    );
    res.json({ categories: decorateCategories(categories, map) });
  },
);

router.post(
  "/product-categories",
  requirePermission("products.manage"),
  async (req, res) => {
    const name = String(req.body?.name || "").trim();
    if (!name)
      return res.status(400).json({ message: "Ангиллын нэр оруулна уу." });
    try {
      const parentId = await assertValidParent(null, req.body?.parentId);
      const last = await ProductCategory.max("sortOrder");
      const category = await ProductCategory.create({
        name,
        slug: await uniqueSlug(req.body?.slug || name),
        parentId,
        sortOrder:
          Number.isFinite(Number(req.body?.sortOrder)) &&
          req.body?.sortOrder !== ""
            ? Number(req.body.sortOrder)
            : (last || 0) + 1,
      });
      const all = await ProductCategory.findAll();
      res
        .status(201)
        .json({
          category: decorateCategories(all).find((c) => c.id === category.id),
        });
    } catch (err) {
      res
        .status(err.statusCode || 400)
        .json({ message: err.message || "Ангилал үүсгэж чадсангүй." });
    }
  },
);

router.put(
  "/product-categories/reorder",
  requirePermission("products.manage"),
  async (req, res) => {
    try {
      const categories = await applyCategoryOrder(req.body?.items);
      const counts = await Product.findAll({
        attributes: [
          "category",
          [sequelize.fn("COUNT", sequelize.col("id")), "count"],
        ],
        group: ["category"],
        raw: true,
      });
      const map = Object.fromEntries(
        counts.map((c) => [c.category, Number(c.count)]),
      );
      res.json({ categories: decorateCategories(categories, map) });
    } catch (err) {
      res
        .status(err.statusCode || 400)
        .json({ message: err.message || "Эрэмбэлж чадсангүй." });
    }
  },
);

router.put(
  "/product-categories/:id",
  requirePermission("products.manage"),
  async (req, res) => {
    const category = await ProductCategory.findByPk(req.params.id);
    if (!category)
      return res.status(404).json({ message: "Ангилал олдсонгүй." });
    const name = String(req.body?.name ?? category.name).trim();
    if (!name)
      return res.status(400).json({ message: "Ангиллын нэр оруулна уу." });
    try {
      const updates = { name };
      if (req.body?.sortOrder !== undefined && req.body.sortOrder !== "")
        updates.sortOrder = Number(req.body.sortOrder) || 0;
      if (req.body?.parentId !== undefined) {
        updates.parentId = await assertValidParent(
          category.id,
          req.body.parentId,
        );
      }
      await sequelize.transaction(async (t) => {
        await category.update(updates, { transaction: t });
        await Product.update(
          { categoryLabel: name },
          { where: { category: category.slug }, transaction: t },
        );
      });
      const all = await ProductCategory.findAll();
      res.json({
        category: decorateCategories(all).find((c) => c.id === category.id),
      });
    } catch (err) {
      res
        .status(err.statusCode || 400)
        .json({ message: err.message || "Ангилал шинэчилж чадсангүй." });
    }
  },
);

router.delete(
  "/product-categories/:id",
  requirePermission("products.manage"),
  async (req, res) => {
    const category = await ProductCategory.findByPk(req.params.id);
    if (!category)
      return res.status(404).json({ message: "Ангилал олдсонгүй." });
    const childCount = await ProductCategory.count({
      where: { parentId: category.id },
    });
    if (childCount > 0) {
      return res
        .status(400)
        .json({
          message: `Энэ ангилалд ${childCount} дэд ангилал байна. Эхлээд дэд ангиллыг устгана уу.`,
        });
    }
    const used = await Product.count({ where: { category: category.slug } });
    if (used > 0) {
      return res
        .status(400)
        .json({
          message: `Энэ ангилалд ${used} бараа байна. Эхлээд барааг өөр ангилал руу шилжүүлнэ үү.`,
        });
    }
    await category.destroy();
    res.json({ ok: true });
  },
);

async function sanitizeProductInput(body, productId) {
  const input = {};
  for (const key of [
    "name",
    "price",
    "imageUrl",
    "subtitle",
    "description",
    "features",
    "sortOrder",
  ]) {
    if (body[key] !== undefined) input[key] = body[key];
  }
  if (input.price !== undefined)
    input.price = Math.max(0, Math.round(Number(input.price) || 0));
  if (body.originalPrice !== undefined) {
    input.originalPrice = Math.max(
      0,
      Math.round(Number(body.originalPrice) || 0),
    );
  }
  if (input.sortOrder !== undefined)
    input.sortOrder = Number(input.sortOrder) || 0;
  if (body.stock !== undefined) {
    input.stock = Math.max(0, Math.round(Number(body.stock) || 0));
    input.inStock = input.stock > 0;
  } else if (body.inStock !== undefined) {
    input.inStock = Boolean(body.inStock);
    if (!input.inStock) input.stock = 0;
  }
  if (input.features !== undefined && !Array.isArray(input.features))
    input.features = [];
  if (body.featured !== undefined || body.isBestChoice !== undefined) {
    input.featured = Boolean(body.featured ?? body.isBestChoice);
  }

  if (body.images !== undefined) {
    input.images = (Array.isArray(body.images) ? body.images : [])
      .map((url) => String(url || "").trim())
      .filter(Boolean);
    input.imageUrl = input.images[0] || null;
  } else if (body.imageUrl !== undefined) {
    input.images = body.imageUrl ? [body.imageUrl] : [];
  }

  if (body.category !== undefined) {
    const category = await ProductCategory.findOne({
      where: { slug: body.category },
    });
    if (!category) {
      const err = new Error("Ангилал олдсонгүй.");
      err.status = 400;
      throw err;
    }
    input.category = category.slug;
    input.categoryLabel = category.name;
  }

  if (body.relatedIds !== undefined) {
    const ids = [
      ...new Set(
        (Array.isArray(body.relatedIds) ? body.relatedIds : []).map(String),
      ),
    ].filter((id) => id !== productId);
    const existing = ids.length
      ? await Product.findAll({ where: { id: ids }, attributes: ["id"] })
      : [];
    const valid = new Set(existing.map((p) => p.id));
    input.relatedIds = ids.filter((id) => valid.has(id));
  }
  return input;
}

router.get(
  "/products",
  requirePermission("products.view"),
  async (req, res) => {
    const products = await Product.findAll({
      order: [
        ["sortOrder", "ASC"],
        ["createdAt", "DESC"],
      ],
    });
    res.json({ products: products.map((p) => serializeProduct(p, req)) });
  },
);

router.post(
  "/products",
  requirePermission("products.manage"),
  async (req, res) => {
    try {
      const input = await sanitizeProductInput(req.body || {});
      if (!input.name)
        return res.status(400).json({ message: "Барааны нэр оруулна уу." });
      if (!input.category)
        return res.status(400).json({ message: "Ангилал сонгоно уу." });
      const product = await Product.create(input);
      res.status(201).json({ product: serializeProduct(product, req) });
    } catch (err) {
      res.status(err.status || 500).json({ message: err.message });
    }
  },
);

router.put(
  "/products/:id",
  requirePermission("products.manage"),
  async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Бүтээгдэхүүн олдсонгүй." });
    try {
      await product.update(
        await sanitizeProductInput(req.body || {}, product.id),
      );
      res.json({ product: serializeProduct(product, req) });
    } catch (err) {
      res.status(err.status || 500).json({ message: err.message });
    }
  },
);

router.delete(
  "/products/:id",
  requirePermission("products.manage"),
  async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Бүтээгдэхүүн олдсонгүй." });
    try {
      await sequelize.transaction(async (t) => {
        await OrderItem.update(
          { productId: null },
          { where: { productId: product.id }, transaction: t },
        );
        const referencing = await Product.findAll({
          where: { relatedIds: { [Op.contains]: [product.id] } },
          transaction: t,
        });
        for (const p of referencing) {
          await p.update(
            {
              relatedIds: (p.relatedIds || []).filter(
                (id) => id !== product.id,
              ),
            },
            { transaction: t },
          );
        }
        await product.destroy({ transaction: t });
      });
      res.json({ ok: true });
    } catch (err) {
      const foreignKey =
        err.parent?.code === "23503" ||
        /foreign key constraint/i.test(err.message || "");
      res.status(err.status || (foreignKey ? 400 : 500)).json({
        message: foreignKey
          ? "Энэ барааг захиалгад ашигласан тул устгах боломжгүй."
          : err.message || "Барааг устгаж чадсангүй.",
      });
    }
  },
);

router.get(
  "/competitions",
  requirePermission("competitions.view"),
  async (req, res) => {
    const competitions = await Competition.findAll({
      include: competitionIncludes,
      order: [["eventDate", "ASC"]],
    });
    const counts = await Registration.findAll({
      attributes: [
        "competitionId",
        [sequelize.fn("COUNT", sequelize.col("id")), "joined"],
      ],
      where: { status: { [Op.ne]: "cancelled" } },
      group: ["competitionId"],
      raw: true,
    });
    const map = Object.fromEntries(
      counts.map((c) => [c.competitionId, Number(c.joined)]),
    );
    res.json({
      competitions: await Promise.all(
        competitions.map((c) =>
          serializeCompetitionAdmin(c, req, { joined: map[c.id] || 0 }),
        ),
      ),
    });
  },
);

router.get(
  "/competitions/:id",
  requirePermission("competitions.view"),
  async (req, res) => {
    const competition = await Competition.findByPk(req.params.id, {
      include: competitionIncludes,
    });
    if (!competition)
      return res.status(404).json({ message: "Тэмцээн олдсонгүй." });
    res.json({
      competition: await serializeCompetitionAdmin(competition, req),
    });
  },
);

router.post(
  "/competitions",
  requirePermission("competitions.manage"),
  async (req, res) => {
    const data = await applyPersonCategoryFields(
      await applyCompetitionLevelFields(
        await applyMatchTypeFields(sanitizeCompetitionInput(req.body)),
      ),
    );
    data.published = false;
    const competition = await Competition.create(data);
    res
      .status(201)
      .json({
        competition: await serializeCompetitionAdmin(competition, req, {
          joined: 0,
        }),
      });
  },
);

router.put(
  "/competitions/:id",
  requirePermission("competitions.manage"),
  async (req, res) => {
    const competition = await Competition.findByPk(req.params.id);
    if (!competition)
      return res.status(404).json({ message: "Тэмцээн олдсонгүй." });
    const data = await applyPersonCategoryFields(
      await applyCompetitionLevelFields(
        await applyMatchTypeFields(sanitizeCompetitionInput(req.body)),
      ),
    );
    delete data.published;
    await competition.update(data);
    await competition.reload({ include: competitionIncludes });
    res.json({
      competition: await serializeCompetitionAdmin(competition, req),
    });
  },
);

router.post(
  "/competitions/:id/publish",
  requirePermission("competitions.manage"),
  async (req, res) => {
    const competition = await Competition.findByPk(req.params.id, {
      include: competitionIncludes,
    });
    if (!competition)
      return res.status(404).json({ message: "Тэмцээн олдсонгүй." });
    await competition.update({ published: true });
    await competition.reload({ include: competitionIncludes });
    res.json({
      competition: await serializeCompetitionAdmin(competition, req),
    });
  },
);

router.post(
  "/competitions/:id/unpublish",
  requirePermission("competitions.manage"),
  async (req, res) => {
    const competition = await Competition.findByPk(req.params.id, {
      include: competitionIncludes,
    });
    if (!competition)
      return res.status(404).json({ message: "Тэмцээн олдсонгүй." });
    await competition.update({ published: false });
    await competition.reload({ include: competitionIncludes });
    res.json({
      competition: await serializeCompetitionAdmin(competition, req),
    });
  },
);

router.delete(
  "/competitions/:id",
  requirePermission("competitions.manage"),
  async (req, res) => {
    const competition = await Competition.findByPk(req.params.id);
    if (!competition)
      return res.status(404).json({ message: "Тэмцээн олдсонгүй." });
    await competition.destroy();
    res.json({ ok: true });
  },
);

router.get(
  "/competitions/:id/registrations",
  requirePermission("competitions.view"),
  async (req, res) => {
    const rows = await Registration.findAll({
      where: { competitionId: req.params.id },
      include: [Member, Division],
      order: [["createdAt", "DESC"]],
    });
    res.json({ registrations: rows.map(serializeRegistration) });
  },
);

router.put(
  "/competitions/:id/registrations/:registrationId",
  requirePermission("competitions.manage"),
  async (req, res) => {
    const registration = await Registration.findOne({
      where: { id: req.params.registrationId, competitionId: req.params.id },
      include: [Member, Division],
    });
    if (!registration)
      return res.status(404).json({ message: "Бүртгэл олдсонгүй." });
    const { status } = req.body || {};
    if (!status)
      return res.status(400).json({ message: "Төлөв шаардлагатай." });
    await registration.update({ status });
    res.json({ registration: serializeRegistration(registration) });
  },
);

router.delete(
  "/competitions/:id/registrations/:registrationId",
  requirePermission("competitions.manage"),
  async (req, res) => {
    const registration = await Registration.findOne({
      where: { id: req.params.registrationId, competitionId: req.params.id },
    });
    if (!registration)
      return res.status(404).json({ message: "Бүртгэл олдсонгүй." });

    const {
      removeCompetitorByRegistrationId,
    } = require("../services/competitorService");
    let matchId = null;
    await sequelize.transaction(async (t) => {
      matchId = await removeCompetitorByRegistrationId(registration.id, {
        transaction: t,
      });
      await registration.destroy({ transaction: t });
    });
    if (matchId) {
      try {
        const { recalculateWholeMatch } = require("../services/resultService");
        await recalculateWholeMatch(matchId);
      } catch (err) {
        console.error("Match recalc after registration delete failed", err);
      }
    }
    res.json({ ok: true });
  },
);

router.get(
  "/trainings",
  requirePermission("trainings.view"),
  async (req, res) => {
    const trainings = await Training.findAll({ order: [["eventDate", "ASC"]] });
    res.json({ trainings: trainings.map((t) => serializeTraining(t, req)) });
  },
);

router.post(
  "/trainings",
  requirePermission("trainings.manage"),
  async (req, res) => {
    const training = await Training.create(req.body || {});
    res.status(201).json({ training });
  },
);

router.put(
  "/trainings/:id",
  requirePermission("trainings.manage"),
  async (req, res) => {
    const training = await Training.findByPk(req.params.id);
    if (!training)
      return res.status(404).json({ message: "Сургалт олдсонгүй." });
    await training.update(req.body || {});
    res.json({ training });
  },
);

router.delete(
  "/trainings/:id",
  requirePermission("trainings.manage"),
  async (req, res) => {
    const training = await Training.findByPk(req.params.id);
    if (!training)
      return res.status(404).json({ message: "Сургалт олдсонгүй." });
    await training.destroy();
    res.json({ ok: true });
  },
);

function noticeFields(body = {}) {
  const title = String(body.title || "").trim();
  const text = String(body.body || "").trim();
  return {
    title,
    body: text,
    published: body.published !== false,
    memberTypeIds: normalizeMemberTypeIds(body.memberTypeIds),
  };
}

async function assertNoticeMemberTypes(ids) {
  if (!ids.length) return;
  const types = await MemberType.findAll({
    where: { id: ids },
    attributes: ["id"],
  });
  if (types.length !== ids.length) {
    const error = new Error("Гишүүний төрөл буруу.");
    error.status = 400;
    throw error;
  }
}

async function maybeBroadcastNotice(notice) {
  if (!notice?.published) return null;
  try {
    return await notifyPublishedNotice(notice);
  } catch (err) {
    console.error("FCM: notice broadcast failed", err);
    return { skipped: true, error: err.message };
  }
}

router.get("/notices", requirePermission("notices.view"), async (_req, res) => {
  const notices = await Notice.findAll({ order: [["createdAt", "DESC"]] });
  res.json({ notices: notices.map(serializeNotice) });
});

router.post(
  "/notices",
  requirePermission("notices.manage"),
  async (req, res) => {
    const fields = noticeFields(req.body);
    if (!fields.title)
      return res.status(400).json({ message: "Гарчиг оруулна уу." });
    if (!fields.body)
      return res.status(400).json({ message: "Агуулга оруулна уу." });
    try {
      await assertNoticeMemberTypes(fields.memberTypeIds);
    } catch (err) {
      return res.status(err.status || 400).json({ message: err.message });
    }
    const notice = await Notice.create(fields);
    const push = await maybeBroadcastNotice(notice);
    res.status(201).json({ notice: serializeNotice(notice), push });
  },
);

router.put(
  "/notices/:id",
  requirePermission("notices.manage"),
  async (req, res) => {
    const notice = await Notice.findByPk(req.params.id);
    if (!notice)
      return res.status(404).json({ message: "Мэдэгдэл олдсонгүй." });
    const wasPublished = Boolean(notice.published);
    const fields = noticeFields({ ...notice.toJSON(), ...req.body });
    if (!fields.title)
      return res.status(400).json({ message: "Гарчиг оруулна уу." });
    if (!fields.body)
      return res.status(400).json({ message: "Агуулга оруулна уу." });
    try {
      await assertNoticeMemberTypes(fields.memberTypeIds);
    } catch (err) {
      return res.status(err.status || 400).json({ message: err.message });
    }
    await notice.update(fields);
    const shouldPush = notice.published && !wasPublished;
    const push = shouldPush ? await maybeBroadcastNotice(notice) : null;
    res.json({ notice: serializeNotice(notice), push });
  },
);

router.delete(
  "/notices/:id",
  requirePermission("notices.manage"),
  async (req, res) => {
    const notice = await Notice.findByPk(req.params.id);
    if (!notice)
      return res.status(404).json({ message: "Мэдэгдэл олдсонгүй." });
    await notice.destroy();
    res.json({ ok: true });
  },
);

router.get("/orders", requirePermission("orders.view"), async (req, res) => {
  await refreshPendingPayments();
  const orders = await Order.findAll({
    include: [
      { model: Member },
      { model: OrderItem, as: "items", include: [Product] },
      Payment,
    ],
    order: [["createdAt", "DESC"]],
  });
  res.json({ orders: orders.map((order) => serializeOrder(order, req)) });
});

router.get("/payments", requirePermission("orders.view"), async (req, res) => {
  await refreshPendingPayments();
  const payments = await Payment.findAll({
    include: [
      Member,
      { model: Order, include: [{ model: OrderItem, as: "items" }] },
    ],
    order: [["createdAt", "DESC"]],
    limit: Number(req.query.limit || 200),
  });
  res.json({
    payments: payments.map((payment) => ({
      ...serializePayment(payment),
      memberName: payment.Member?.name || "",
      memberCode: payment.Member?.memberCode || "",
      orderStatus: payment.Order?.status || null,
      orderTotal: payment.Order?.total ?? payment.amount,
      items: (payment.Order?.items || []).map((item) => `${item.name} ×${item.quantity}`).join(", "),
    })),
  });
});

router.post(
  "/payments/:id/check",
  requirePermission("orders.manage"),
  async (req, res) => {
    const payment = await Payment.findByPk(req.params.id, { include: [Order] });
    if (!payment) return res.status(404).json({ message: "Төлбөр олдсонгүй." });
    if (payment.method !== "most") {
      return res.status(400).json({ message: "Зөвхөн MOST төлбөрийг шалгана." });
    }
    try {
      const order = await syncMostPayment(payment);
      res.json({
        ok: true,
        payment: serializePayment(order?.Payment || payment),
        order: order ? serializeOrder(order, req) : null,
      });
    } catch (err) {
      res.status(err.statusCode || 500).json({ message: err.message || "Төлбөр шалгаж чадсангүй." });
    }
  },
);

router.put(
  "/orders/:id",
  requirePermission("orders.manage"),
  async (req, res) => {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: "Захиалга олдсонгүй." });
    await order.update({ status: req.body.status });
    res.json({ order });
  },
);

router.get(
  "/transactions",
  requirePermission("transactions.view"),
  async (req, res) => {
    const transactions = await Transaction.findAll({
      include: [Member],
      order: [["createdAt", "DESC"]],
      limit: Number(req.query.limit || 100),
    });
    res.json({ transactions });
  },
);

router.get(
  "/attendance",
  requirePermission("attendance.view"),
  async (req, res) => {
    const presentOnly =
      req.query.present === "1" || req.query.present === "true";
    const date = normalizeDateKey(req.query.date);
    const q = String(req.query.q || "").trim();
    const where = {};
    if (presentOnly) where.checkOutAt = null;
    if (date) {
      const start = new Date(`${date}T00:00:00+08:00`);
      const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
      where.createdAt = { [Op.gte]: start, [Op.lt]: end };
    }
    const memberWhere = q
      ? {
          [Op.or]: [
            { name: { [Op.iLike]: `%${q}%` } },
            { firstName: { [Op.iLike]: `%${q}%` } },
            { lastName: { [Op.iLike]: `%${q}%` } },
            { memberCode: { [Op.iLike]: `%${q}%` } },
          ],
        }
      : undefined;
    const attendance = await Attendance.findAll({
      where,
      include: [
        memberWhere
          ? { model: Member, where: memberWhere, required: true }
          : { model: Member },
      ],
      order: [["createdAt", "DESC"]],
      limit: 500,
    });
    res.json({
      attendance: attendance.map((row) => {
        const json = row.toJSON();
        const hours = json.checkOutAt
          ? attendanceHours(json.createdAt, json.checkOutAt)
          : 0;
        return { ...json, hours, present: !json.checkOutAt };
      }),
    });
  },
);

router.post(
  "/attendance/remind-leave",
  requirePermission("attendance.scan"),
  async (req, res) => {
    const ids = [...new Set((req.body?.attendanceIds || []).filter(Boolean))];
    if (!ids.length) return res.status(400).json({ message: "Гишүүн сонгоно уу." });
    const rows = await Attendance.findAll({
      where: { id: { [Op.in]: ids }, checkOutAt: null },
      include: [{ model: Member, attributes: ["id"] }],
    });
    const memberIds = [
      ...new Set(
        rows
          .map((row) => row.Member?.id || row.memberId)
          .filter(Boolean),
      ),
    ];
    if (!memberIds.length) {
      return res
        .status(400)
        .json({ message: "Ирсэн (явсан дараагүй) гишүүн олдсонгүй." });
    }
    const title = "PRIME";
    const body = "Та явсан товчоо дарна уу";
    let notice = null;
    try {
      notice = await Notice.create({
        title,
        body,
        published: true,
        memberTypeIds: [],
        memberIds,
      });
    } catch (err) {
      console.error("FCM: failed to save leave reminder notice", err);
    }
    const result = await broadcastToMembers(memberIds, {
      title,
      body,
      data: {
        type: "notice",
        noticeId: notice ? String(notice.id) : "",
        action: "leave",
      },
      includeParents: false,
    });
    res.json({
      sent: memberIds.length,
      tokenCount: result.tokenCount,
      successCount: result.successCount,
      skipped: result.skipped,
    });
  },
);

router.post(
  "/attendance/:id/check-out",
  requirePermission("attendance.scan"),
  async (req, res) => {
    const row = await Attendance.findByPk(req.params.id, { include: [Member] });
    if (!row) return res.status(404).json({ message: "Ирц олдсонгүй." });
    if (row.checkOutAt) {
      return res.status(409).json({ message: "Энэ ирц аль хэдийн явсан бүртгэлтэй." });
    }
    const member = row.Member;
    if (!member) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    try {
      const result = await checkOut(member);
      await member.reload();
      res.json({
        action: result.action,
        message: result.message,
        hours: result.hours,
        xpAwarded: result.xpAwarded,
        attendance: serializeSession(result.attendance),
        member: serializeMember(member, req),
        club: await loadClubStatus(),
      });
    } catch (e) {
      res.status(e.statusCode || 400).json({ message: e.message });
    }
  },
);

router.put(
  "/attendance/location",
  requirePermission("settings.manage"),
  async (req, res) => {
    const location = await saveClubLocation(req.body || {});
    res.json({ location });
  },
);

router.post(
  "/attendance/scan",
  requirePermission("attendance.scan"),
  async (req, res) => {
    const payload = String(req.body?.payload || "");
    const parts = payload.split("|");
    if (parts[0] === GATE_PREFIX) {
      return res
        .status(400)
        .json({ message: "Энэ QR-ийг гишүүний аппаар уншуулна." });
    }
    const code = parts[1];
    if (!code) return res.status(400).json({ message: "QR буруу." });
    const member = await Member.findOne({ where: { memberCode: code } });
    if (!member) return res.status(404).json({ message: "Гишүүн олдсонгүй." });
    try {
      const open = await openSession(member.id);
      const result = await applyGate(member, open ? "OUT" : "IN");
      await member.reload();
      res.json({
        action: result.action,
        message: result.message,
        hours: result.hours,
        xpAwarded: result.xpAwarded,
        attendance: serializeSession(result.attendance),
        member: serializeMember(member, req),
        club: await loadClubStatus(),
      });
    } catch (e) {
      res.status(e.statusCode || 400).json({ message: e.message });
    }
  },
);

module.exports = router;
