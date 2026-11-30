const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  sanitizeFeeSchedule,
  quoteCompetitionFee,
  chargeableFee,
  isJuniorAthlete,
} = require('./fees');

const windows = [
  { id: 'earlyBird', label: 'Early bird', enabled: true, percent: 30, until: '2026-10-05T16:00:00.000Z' },
  { id: 'mid', label: '2-р шат', enabled: true, percent: 20, until: '2026-10-12T16:00:00.000Z' },
  { id: 'standard', label: 'Энгийн бүртгэл', enabled: true, percent: 15, until: null },
];

const base = {
  fee: 100000,
  registrationCloseAt: '2026-10-20T16:00:00.000Z',
  feeSchedule: {
    windows,
    latePenalty: { enabled: true, percent: 20 },
    groups: {
      junior: { enabled: true, percent: 10 },
      student: { enabled: true, percent: 5 },
      official: { enabled: false, percent: 0 },
    },
  },
};

test('legacy early bird + standard still resolve', () => {
  const quote = quoteCompetitionFee({
    fee: 100000,
    registrationCloseAt: '2026-10-20T16:00:00.000Z',
    feeSchedule: {
      earlyBird: { enabled: true, percent: 30, until: '2026-10-05T16:00:00.000Z' },
      standard: { enabled: true, percent: 15 },
    },
  }, { now: new Date('2026-10-01T12:00:00.000Z') });
  assert.equal(quote.window, 'earlyBird');
  assert.equal(quote.payableFee, 70000);
});

test('early bird 30% during the first window', () => {
  const quote = quoteCompetitionFee(base, { now: new Date('2026-10-01T12:00:00.000Z') });
  assert.equal(quote.window, 'earlyBird');
  assert.equal(quote.payableFee, 70000);
});

test('middle window between early bird and standard', () => {
  const quote = quoteCompetitionFee(base, { now: new Date('2026-10-08T12:00:00.000Z') });
  assert.equal(quote.window, 'mid');
  assert.equal(quote.windowLabel, '2-р шат');
  assert.equal(quote.payableFee, 80000);
});

test('standard 15% after dated windows, before close', () => {
  const quote = quoteCompetitionFee(base, { now: new Date('2026-10-15T12:00:00.000Z') });
  assert.equal(quote.window, 'standard');
  assert.equal(quote.payableFee, 85000);
});

test('late penalty after registration closes', () => {
  const quote = quoteCompetitionFee(base, { now: new Date('2026-10-21T12:00:00.000Z') });
  assert.equal(quote.window, 'late');
  assert.equal(quote.payableFee, 120000);
});

test('junior 10% stacks on the active window', () => {
  const quote = quoteCompetitionFee(base, {
    now: new Date('2026-10-08T12:00:00.000Z'),
    member: { MemberType: { category: 'junior' } },
  });
  assert.equal(quote.payableFee, 72000);
  assert.equal(quote.audience, 'junior');
});

test('student percent applies instead of junior', () => {
  const quote = quoteCompetitionFee(base, {
    now: new Date('2026-10-08T12:00:00.000Z'),
    member: { MemberType: { category: 'student' } },
  });
  assert.equal(quote.payableFee, 76000);
  assert.equal(quote.audience, 'student');
});

test('activity discount applies when the member is in that program', () => {
  const quote = quoteCompetitionFee({
    ...base,
    feeSchedule: {
      ...base.feeSchedule,
      activityDiscounts: [{ activityId: 'smdp', enabled: true, percent: 25 }],
    },
  }, {
    now: new Date('2026-10-08T12:00:00.000Z'),
    member: { MemberType: { category: 'official' }, developmentActivityId: 'smdp' },
  });
  assert.equal(quote.payableFee, 60000);
  assert.equal(quote.audience, 'activity:smdp');
});

test('best of junior vs activity wins, no double dip', () => {
  const quote = quoteCompetitionFee({
    ...base,
    feeSchedule: {
      ...base.feeSchedule,
      activityDiscounts: [{ activityId: 'rodp', enabled: true, percent: 25 }],
    },
  }, {
    now: new Date('2026-10-08T12:00:00.000Z'),
    member: {
      MemberType: { category: 'junior' },
      developmentActivities: [{ id: 'rodp' }],
    },
  });
  assert.equal(quote.payableFee, 60000);
  assert.equal(quote.audience, 'activity:rodp');
});

test('legacy junior field migrates into groups.junior', () => {
  const clean = sanitizeFeeSchedule({ junior: { enabled: true, percent: 20 } });
  assert.equal(clean.groups.junior.enabled, true);
  assert.equal(clean.groups.junior.percent, 20);
});

test('no schedule keeps the base fee', () => {
  const quote = quoteCompetitionFee({ fee: 50000 });
  assert.equal(quote.payableFee, 50000);
  assert.equal(quote.window, 'base');
});

test('disabled late penalty falls back to the open-ended window after close', () => {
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
  assert.equal(isJuniorAthlete({}, 'Junior'), true);
  assert.equal(isJuniorAthlete({ category: 'official' }, 'Junior'), false);
  assert.equal(isJuniorAthlete({ category: 'official' }, 'Overall'), false);
});

test('sanitize keeps a dynamic window list', () => {
  const clean = sanitizeFeeSchedule({
    windows: [
      { label: 'Early bird', enabled: true, percent: 140, until: 'not-a-date' },
      { id: 'mid', label: '2-р шат', enabled: true, percent: 20, until: '2026-10-12T16:00:00.000Z' },
    ],
    groups: { junior: { enabled: 1, percent: -5 } },
  });
  assert.equal(clean.windows.length, 2);
  assert.equal(clean.windows[0].percent, 100);
  assert.equal(clean.windows[0].until, null);
  assert.equal(clean.windows[1].id, 'mid');
  assert.equal(clean.groups.junior.enabled, true);
  assert.equal(clean.groups.junior.percent, 0);
});
