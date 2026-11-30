const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  sanitizeFeeSchedule,
  quoteCompetitionFee,
  chargeableFee,
  isJuniorAthlete,
} = require('./fees');

const base = {
  fee: 100000,
  registrationCloseAt: '2026-10-20T16:00:00.000Z',
  feeSchedule: {
    earlyBird: { enabled: true, percent: 30, until: '2026-10-05T16:00:00.000Z' },
    standard: { enabled: true, percent: 15 },
    latePenalty: { enabled: true, percent: 20 },
    junior: { enabled: true, percent: 20 },
  },
};

test('early bird 30% during the window', () => {
  const quote = quoteCompetitionFee(base, { now: new Date('2026-10-01T12:00:00.000Z') });
  assert.equal(quote.window, 'earlyBird');
  assert.equal(quote.payableFee, 70000);
});

test('standard 15% after early bird, before close', () => {
  const quote = quoteCompetitionFee(base, { now: new Date('2026-10-10T12:00:00.000Z') });
  assert.equal(quote.window, 'standard');
  assert.equal(quote.payableFee, 85000);
});

test('late penalty after registration closes', () => {
  const quote = quoteCompetitionFee(base, { now: new Date('2026-10-21T12:00:00.000Z') });
  assert.equal(quote.window, 'late');
  assert.equal(quote.payableFee, 120000);
});

test('junior stacks on early bird', () => {
  const quote = quoteCompetitionFee(base, {
    now: new Date('2026-10-01T12:00:00.000Z'),
    isJunior: true,
  });
  assert.equal(quote.payableFee, 56000);
  assert.equal(quote.isJunior, true);
});

test('no schedule keeps the base fee', () => {
  const quote = quoteCompetitionFee({ fee: 50000 });
  assert.equal(quote.payableFee, 50000);
  assert.equal(quote.window, 'base');
});

test('disabled late penalty falls back to standard after close', () => {
  const quote = quoteCompetitionFee({
    ...base,
    feeSchedule: { ...base.feeSchedule, latePenalty: { enabled: false, percent: 20 } },
  }, { now: new Date('2026-10-21T12:00:00.000Z') });
  assert.equal(quote.window, 'standard');
  assert.equal(quote.payableFee, 85000);
});

test('quoted fee is locked for later payment', () => {
  assert.equal(chargeableFee(base, {}, { quotedFee: 70000 }), 70000);
});

test('junior athlete from member type', () => {
  assert.equal(isJuniorAthlete({ MemberType: { category: 'junior' } }), true);
  assert.equal(isJuniorAthlete({ category: 'official' }, 'Junior'), true);
  assert.equal(isJuniorAthlete({ category: 'official' }, 'Overall'), false);
});

test('sanitize clamps percents and fills defaults', () => {
  const clean = sanitizeFeeSchedule({
    earlyBird: { enabled: true, percent: 140, until: 'not-a-date' },
    junior: { enabled: 1, percent: -5 },
  });
  assert.equal(clean.earlyBird.percent, 100);
  assert.equal(clean.earlyBird.until, null);
  assert.equal(clean.junior.enabled, true);
  assert.equal(clean.junior.percent, 0);
});
