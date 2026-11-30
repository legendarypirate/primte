const GROUP_KEYS = ['junior', 'student', 'official'];

function emptyAudiences() {
  return {
    junior: false,
    student: false,
    official: false,
    activityIds: [],
  };
}

function emptyFeeWindow(overrides = {}) {
  return {
    id: overrides.id || 'window-1',
    label: overrides.label || 'Цонх',
    enabled: Boolean(overrides.enabled),
    percent: overrides.percent ?? 0,
    until: overrides.until ?? null,
    audiences: sanitizeAudiences(overrides.audiences),
  };
}

function emptyFeeSchedule() {
  return {
    windows: [
      emptyFeeWindow({ id: 'earlyBird', label: 'Early bird', percent: 30 }),
      emptyFeeWindow({ id: 'standard', label: 'Энгийн бүртгэл', percent: 15 }),
    ],
    latePenalty: { enabled: false, percent: 10 },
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

function sanitizeAudiences(input) {
  const src = input && typeof input === 'object' ? input : {};
  const activityIds = Array.isArray(src.activityIds)
    ? [...new Set(src.activityIds.map((id) => String(id || '').trim()).filter(Boolean))]
    : [];
  return {
    junior: Boolean(src.junior),
    student: Boolean(src.student),
    official: Boolean(src.official),
    activityIds,
  };
}

function hasAudienceFilter(audiences = {}) {
  return Boolean(
    audiences.junior || audiences.student || audiences.official || (audiences.activityIds || []).length
  );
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
    audiences: sanitizeAudiences(row.audiences),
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
      audiences: src.earlyBird.audiences,
    }, 0));
  }
  if (src.standard && typeof src.standard === 'object') {
    windows.push(sanitizeWindow({
      id: src.standard.id || 'standard',
      label: src.standard.label || 'Энгийн бүртгэл',
      enabled: src.standard.enabled,
      percent: src.standard.percent,
      until: src.standard.until,
      audiences: src.standard.audiences,
    }, windows.length));
  }
  return windows.filter(Boolean);
}

function sanitizeFeeSchedule(input) {
  const src = input && typeof input === 'object' ? input : {};
  const defaults = emptyFeeSchedule();
  const late = src.latePenalty && typeof src.latePenalty === 'object' ? src.latePenalty : {};
  const hasWindows = Array.isArray(src.windows);
  const rawWindows = hasWindows ? src.windows : migrateLegacyWindows(src);
  return {
    windows: rawWindows.map(sanitizeWindow).filter(Boolean),
    latePenalty: {
      enabled: Boolean(late.enabled),
      percent: clampPercent(late.percent, defaults.latePenalty.percent),
    },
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

function windowMatchesMember(window, opts = {}) {
  const audiences = window.audiences || emptyAudiences();
  if (!hasAudienceFilter(audiences)) return true;
  const typeKey = opts.isJunior && !memberTypeCategory(opts.member, opts.category)
    ? 'junior'
    : memberTypeCategory(opts.member, opts.category);
  if (typeKey && audiences[typeKey]) return true;
  const ids = memberActivityIds(opts.member);
  return (audiences.activityIds || []).some((id) => ids.has(String(id)));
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

function resolveFeeWindow(competition = {}, now = new Date(), opts = {}) {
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
    if (!windowMatchesMember(window, opts)) continue;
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
  const window = resolveFeeWindow(competition, now, opts);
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

  return {
    baseFee,
    payableFee: payable,
    window: window.key,
    windowLabel: window.label,
    until: window.until || null,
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
  emptyFeeSchedule,
  emptyFeeWindow,
  sanitizeFeeSchedule,
  isJuniorAthlete,
  memberTypeCategory,
  windowMatchesMember,
  resolveFeeWindow,
  quoteCompetitionFee,
  previewFeeSchedule,
  chargeableFee,
};
