const GROUP_KEYS = ['junior', 'student', 'official'];
const GROUP_LABELS = {
  junior: 'Junior',
  student: 'Student',
  official: 'Official',
};

function emptyFeeWindow(overrides = {}) {
  return {
    id: overrides.id || 'window-1',
    label: overrides.label || 'Цонх',
    enabled: Boolean(overrides.enabled),
    percent: overrides.percent ?? 0,
    until: overrides.until ?? null,
  };
}

function emptyGroup(percent = 0) {
  return { enabled: false, percent };
}

function emptyFeeSchedule() {
  return {
    windows: [
      emptyFeeWindow({ id: 'earlyBird', label: 'Early bird', percent: 30 }),
      emptyFeeWindow({ id: 'standard', label: 'Энгийн бүртгэл', percent: 15 }),
    ],
    latePenalty: { enabled: false, percent: 10 },
    groups: {
      junior: emptyGroup(10),
      student: emptyGroup(0),
      official: emptyGroup(0),
    },
    activityDiscounts: [],
  };
}

function clampPercent(value, fallback = 0, max = 100) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(0, Math.round(n)));
}

function parseWhen(value) {
  if (value == null || value === '') return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function dateOrNull(value) {
  if (value == null || value === '') return null;
  const raw = String(value).trim();
  return parseWhen(raw) ? raw : null;
}

function sanitizeWindow(row, index) {
  if (!row || typeof row !== 'object') return null;
  const id = String(row.id || '').trim() || `window-${index + 1}`;
  const label = String(row.label || '').trim() || `Цонх ${index + 1}`;
  return {
    id,
    label,
    enabled: Boolean(row.enabled),
    percent: clampPercent(row.percent, 0),
    until: dateOrNull(row.until),
  };
}

function migrateLegacyWindows(src) {
  const windows = [];
  if (src.earlyBird && typeof src.earlyBird === 'object') {
    windows.push(sanitizeWindow({
      id: src.earlyBird.id || 'earlyBird',
      label: src.earlyBird.label || 'Early bird',
      enabled: src.earlyBird.enabled,
      percent: src.earlyBird.percent,
      until: src.earlyBird.until,
    }, 0));
  }
  if (src.standard && typeof src.standard === 'object') {
    windows.push(sanitizeWindow({
      id: src.standard.id || 'standard',
      label: src.standard.label || 'Энгийн бүртгэл',
      enabled: src.standard.enabled,
      percent: src.standard.percent,
      until: src.standard.until,
    }, windows.length));
  }
  return windows.filter(Boolean);
}

function sanitizeGroup(row, fallbackPercent = 0) {
  const src = row && typeof row === 'object' ? row : {};
  return {
    enabled: Boolean(src.enabled),
    percent: clampPercent(src.percent, fallbackPercent),
  };
}

function sanitizeGroups(src) {
  const groups = src.groups && typeof src.groups === 'object' ? src.groups : {};
  const juniorLegacy = src.junior && typeof src.junior === 'object' ? src.junior : null;
  return {
    junior: sanitizeGroup(groups.junior || juniorLegacy, 10),
    student: sanitizeGroup(groups.student, 0),
    official: sanitizeGroup(groups.official, 0),
  };
}

function sanitizeActivityDiscount(row) {
  if (!row || typeof row !== 'object') return null;
  const activityId = String(row.activityId || row.id || '').trim();
  if (!activityId) return null;
  return {
    activityId,
    enabled: row.enabled !== false,
    percent: clampPercent(row.percent, 0),
  };
}

function sanitizeFeeSchedule(input) {
  const src = input && typeof input === 'object' ? input : {};
  const defaults = emptyFeeSchedule();
  const late = src.latePenalty && typeof src.latePenalty === 'object' ? src.latePenalty : {};
  const hasWindows = Array.isArray(src.windows);
  const rawWindows = hasWindows ? src.windows : migrateLegacyWindows(src);
  const seen = new Set();
  const activityDiscounts = (Array.isArray(src.activityDiscounts) ? src.activityDiscounts : [])
    .map(sanitizeActivityDiscount)
    .filter(Boolean)
    .filter((row) => {
      if (seen.has(row.activityId)) return false;
      seen.add(row.activityId);
      return true;
    });
  return {
    windows: rawWindows.map(sanitizeWindow).filter(Boolean),
    latePenalty: {
      enabled: Boolean(late.enabled),
      percent: clampPercent(late.percent, defaults.latePenalty.percent),
    },
    groups: sanitizeGroups(src),
    activityDiscounts,
  };
}

function applyDiscount(base, percent) {
  const amount = Math.round(base * (Number(percent) || 0) / 100);
  return { amount, payable: Math.max(0, base - amount) };
}

function applyPenalty(base, percent) {
  const amount = Math.round(base * (Number(percent) || 0) / 100);
  return { amount, payable: base + amount };
}

function memberTypeCategory(member, category) {
  const typeCategory = String(
    member?.MemberType?.category || member?.category || member?.memberType?.category || ''
  ).toLowerCase();
  if (GROUP_KEYS.includes(typeCategory)) return typeCategory;
  const hay = String(category || '').toLowerCase();
  if (hay.includes('junior')) return 'junior';
  if (hay.includes('student')) return 'student';
  if (hay.includes('official')) return 'official';
  return null;
}

function isJuniorAthlete(member, category) {
  return memberTypeCategory(member, category) === 'junior';
}

function memberActivityIds(member) {
  const ids = new Set();
  if (member?.developmentActivityId) ids.add(String(member.developmentActivityId));
  const many = member?.developmentActivities || member?.DevelopmentActivities || [];
  for (const row of many) {
    if (row?.id) ids.add(String(row.id));
    if (row?.developmentActivityId) ids.add(String(row.developmentActivityId));
  }
  return ids;
}

function resolveAudienceDiscount(schedule, { member, category, isJunior } = {}) {
  const matches = [];
  const typeKey = isJunior && !memberTypeCategory(member, category)
    ? 'junior'
    : memberTypeCategory(member, category);
  if (typeKey && schedule.groups?.[typeKey]?.enabled && schedule.groups[typeKey].percent > 0) {
    matches.push({
      key: typeKey,
      label: GROUP_LABELS[typeKey],
      percent: schedule.groups[typeKey].percent,
    });
  }
  const activityIds = memberActivityIds(member);
  for (const row of schedule.activityDiscounts || []) {
    if (!row.enabled || row.percent <= 0) continue;
    if (!activityIds.has(String(row.activityId))) continue;
    matches.push({
      key: `activity:${row.activityId}`,
      label: 'Хөтөлбөр',
      percent: row.percent,
    });
  }
  if (!matches.length) return null;
  return matches.sort((a, b) => b.percent - a.percent || a.key.localeCompare(b.key))[0];
}

function sortedWindows(windows = []) {
  return windows
    .map((window, index) => ({ window, index, untilDate: parseWhen(window.until) }))
    .sort((a, b) => {
      if (!a.untilDate && !b.untilDate) return a.index - b.index;
      if (!a.untilDate) return 1;
      if (!b.untilDate) return -1;
      const diff = a.untilDate.getTime() - b.untilDate.getTime();
      return diff !== 0 ? diff : a.index - b.index;
    })
    .map((item) => item.window);
}

function resolveFeeWindow(competition = {}, now = new Date()) {
  const schedule = sanitizeFeeSchedule(competition.feeSchedule);
  const closeAt = parseWhen(competition.registrationCloseAt);
  const t = now.getTime();
  const afterClose = Boolean(closeAt && t > closeAt.getTime());

  if (afterClose && schedule.latePenalty.enabled) {
    return {
      key: 'late',
      label: 'Хоцорсон бүртгэл',
      kind: 'penalty',
      percent: schedule.latePenalty.percent,
      until: null,
    };
  }

  const active = sortedWindows(schedule.windows.filter((window) => window.enabled));
  for (const window of active) {
    const untilDate = parseWhen(window.until);
    if (untilDate) {
      if (t <= untilDate.getTime()) {
        return {
          key: window.id,
          label: window.label,
          kind: 'discount',
          percent: window.percent,
          until: window.until,
        };
      }
      continue;
    }
    return {
      key: window.id,
      label: window.label,
      kind: 'discount',
      percent: window.percent,
      until: competition.registrationCloseAt || null,
    };
  }

  return {
    key: 'base',
    label: 'Үндсэн хураамж',
    kind: 'none',
    percent: 0,
    until: competition.registrationCloseAt || null,
  };
}

function quoteCompetitionFee(competition = {}, opts = {}) {
  const now = opts.now || new Date();
  const baseFee = Math.max(0, Math.round(Number(competition.fee) || 0));
  const schedule = sanitizeFeeSchedule(competition.feeSchedule);
  const window = resolveFeeWindow(competition, now);
  const adjustments = [];
  let payable = baseFee;

  if (window.kind === 'discount' && window.percent > 0) {
    const next = applyDiscount(payable, window.percent);
    adjustments.push({
      key: window.key,
      label: `${window.label} −${window.percent}%`,
      percent: -window.percent,
      amount: -next.amount,
    });
    payable = next.payable;
  } else if (window.kind === 'penalty' && window.percent > 0) {
    const next = applyPenalty(baseFee, window.percent);
    adjustments.push({
      key: 'late',
      label: `Хоцорсон бүртгэл +${window.percent}%`,
      percent: window.percent,
      amount: next.amount,
    });
    payable = next.payable;
  }

  const audience = resolveAudienceDiscount(schedule, opts);
  if (audience) {
    const next = applyDiscount(payable, audience.percent);
    adjustments.push({
      key: audience.key,
      label: `${audience.label} −${audience.percent}%`,
      percent: -audience.percent,
      amount: -next.amount,
    });
    payable = next.payable;
  }

  return {
    baseFee,
    payableFee: payable,
    window: window.key,
    windowLabel: window.label,
    until: window.until || null,
    isJunior: audience?.key === 'junior',
    audience: audience ? audience.key : null,
    adjustments,
    schedule,
  };
}

function previewFeeSchedule(competition = {}) {
  const baseFee = Math.max(0, Math.round(Number(competition.fee) || 0));
  const schedule = sanitizeFeeSchedule(competition.feeSchedule);
  const windows = schedule.windows.map((window) => {
    const fee = window.enabled ? applyDiscount(baseFee, window.percent).payable : baseFee;
    return { id: window.id, fee };
  });
  const lateFee = schedule.latePenalty.enabled
    ? applyPenalty(baseFee, schedule.latePenalty.percent).payable
    : baseFee;
  return {
    baseFee,
    windows,
    late: { fee: lateFee },
  };
}

function chargeableFee(competition, member, { category, quotedFee } = {}) {
  if (quotedFee != null && Number.isFinite(Number(quotedFee))) {
    return Math.max(0, Math.round(Number(quotedFee)));
  }
  return quoteCompetitionFee(competition, { member, category }).payableFee;
}

module.exports = {
  GROUP_KEYS,
  GROUP_LABELS,
  emptyFeeSchedule,
  emptyFeeWindow,
  sanitizeFeeSchedule,
  isJuniorAthlete,
  memberTypeCategory,
  resolveFeeWindow,
  quoteCompetitionFee,
  previewFeeSchedule,
  chargeableFee,
};
