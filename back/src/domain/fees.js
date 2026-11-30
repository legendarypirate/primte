function emptyFeeWindow(overrides = {}) {
  return {
    id: overrides.id || 'window-1',
    label: overrides.label || 'Цонх',
    enabled: Boolean(overrides.enabled),
    percent: overrides.percent ?? 0,
    until: overrides.until ?? null,
  };
}

function emptyFeeSchedule() {
  return {
    windows: [
      emptyFeeWindow({ id: 'earlyBird', label: 'Early bird', percent: 30 }),
      emptyFeeWindow({ id: 'standard', label: 'Энгийн бүртгэл', percent: 15 }),
    ],
    latePenalty: { enabled: false, percent: 10 },
    junior: { enabled: false, percent: 20 },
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

function sanitizeFeeSchedule(input) {
  const src = input && typeof input === 'object' ? input : {};
  const defaults = emptyFeeSchedule();
  const late = src.latePenalty && typeof src.latePenalty === 'object' ? src.latePenalty : {};
  const junior = src.junior && typeof src.junior === 'object' ? src.junior : {};
  const hasWindows = Array.isArray(src.windows);
  const rawWindows = hasWindows ? src.windows : migrateLegacyWindows(src);
  return {
    windows: rawWindows.map(sanitizeWindow).filter(Boolean),
    latePenalty: {
      enabled: Boolean(late.enabled),
      percent: clampPercent(late.percent, defaults.latePenalty.percent),
    },
    junior: {
      enabled: Boolean(junior.enabled),
      percent: clampPercent(junior.percent, defaults.junior.percent),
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

function isJuniorAthlete(member, category) {
  const typeCategory = member?.MemberType?.category || member?.category || member?.memberType?.category;
  if (String(typeCategory || '').toLowerCase() === 'junior') return true;
  return /junior/i.test(String(category || ''));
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

function quoteCompetitionFee(competition = {}, { now = new Date(), isJunior = false } = {}) {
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

  const juniorApplies = Boolean(isJunior && schedule.junior.enabled && schedule.junior.percent > 0);
  if (juniorApplies) {
    const next = applyDiscount(payable, schedule.junior.percent);
    adjustments.push({
      key: 'junior',
      label: `Junior −${schedule.junior.percent}%`,
      percent: -schedule.junior.percent,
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
    isJunior: juniorApplies,
    adjustments,
    schedule,
  };
}

function previewFeeSchedule(competition = {}) {
  const baseFee = Math.max(0, Math.round(Number(competition.fee) || 0));
  const schedule = sanitizeFeeSchedule(competition.feeSchedule);
  const withJunior = (fee) => (
    schedule.junior.enabled
      ? applyDiscount(fee, schedule.junior.percent).payable
      : fee
  );
  const windows = schedule.windows.map((window) => {
    const fee = window.enabled ? applyDiscount(baseFee, window.percent).payable : baseFee;
    return { id: window.id, fee, juniorFee: withJunior(fee) };
  });
  const lateFee = schedule.latePenalty.enabled
    ? applyPenalty(baseFee, schedule.latePenalty.percent).payable
    : baseFee;
  return {
    baseFee,
    windows,
    late: { fee: lateFee, juniorFee: withJunior(lateFee) },
  };
}

function chargeableFee(competition, member, { category, quotedFee } = {}) {
  if (quotedFee != null && Number.isFinite(Number(quotedFee))) {
    return Math.max(0, Math.round(Number(quotedFee)));
  }
  return quoteCompetitionFee(competition, {
    isJunior: isJuniorAthlete(member, category),
  }).payableFee;
}

module.exports = {
  emptyFeeSchedule,
  emptyFeeWindow,
  sanitizeFeeSchedule,
  isJuniorAthlete,
  resolveFeeWindow,
  quoteCompetitionFee,
  previewFeeSchedule,
  chargeableFee,
};
