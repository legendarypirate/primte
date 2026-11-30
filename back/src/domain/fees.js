function emptyFeeSchedule() {
  return {
    earlyBird: { enabled: false, percent: 30, until: null },
    standard: { enabled: false, percent: 15 },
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

function sanitizeFeeSchedule(input) {
  const src = input && typeof input === 'object' ? input : {};
  const defaults = emptyFeeSchedule();
  const early = src.earlyBird && typeof src.earlyBird === 'object' ? src.earlyBird : {};
  const standard = src.standard && typeof src.standard === 'object' ? src.standard : {};
  const late = src.latePenalty && typeof src.latePenalty === 'object' ? src.latePenalty : {};
  const junior = src.junior && typeof src.junior === 'object' ? src.junior : {};
  return {
    earlyBird: {
      enabled: Boolean(early.enabled),
      percent: clampPercent(early.percent, defaults.earlyBird.percent),
      until: dateOrNull(early.until),
    },
    standard: {
      enabled: Boolean(standard.enabled),
      percent: clampPercent(standard.percent, defaults.standard.percent),
    },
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

function resolveFeeWindow(competition = {}, now = new Date()) {
  const schedule = sanitizeFeeSchedule(competition.feeSchedule);
  const closeAt = parseWhen(competition.registrationCloseAt);
  const earlyUntil = parseWhen(schedule.earlyBird.until);
  const t = now.getTime();
  const afterClose = Boolean(closeAt && t > closeAt.getTime());

  if (schedule.earlyBird.enabled && earlyUntil && t <= earlyUntil.getTime()) {
    return {
      key: 'earlyBird',
      label: 'Early bird',
      kind: 'discount',
      percent: schedule.earlyBird.percent,
      until: schedule.earlyBird.until,
    };
  }

  if (afterClose && schedule.latePenalty.enabled) {
    return {
      key: 'late',
      label: 'Хоцорсон бүртгэл',
      kind: 'penalty',
      percent: schedule.latePenalty.percent,
      until: null,
    };
  }

  if (schedule.standard.enabled) {
    return {
      key: 'standard',
      label: 'Энгийн бүртгэл',
      kind: 'discount',
      percent: schedule.standard.percent,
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
  const earlyFee = schedule.earlyBird.enabled
    ? applyDiscount(baseFee, schedule.earlyBird.percent).payable
    : baseFee;
  const standardFee = schedule.standard.enabled
    ? applyDiscount(baseFee, schedule.standard.percent).payable
    : baseFee;
  const lateFee = schedule.latePenalty.enabled
    ? applyPenalty(baseFee, schedule.latePenalty.percent).payable
    : baseFee;
  return {
    baseFee,
    earlyBird: { fee: earlyFee, juniorFee: withJunior(earlyFee) },
    standard: { fee: standardFee, juniorFee: withJunior(standardFee) },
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
  sanitizeFeeSchedule,
  isJuniorAthlete,
  resolveFeeWindow,
  quoteCompetitionFee,
  previewFeeSchedule,
  chargeableFee,
};
