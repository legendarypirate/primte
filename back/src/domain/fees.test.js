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

test('window checkboxes limit who gets that discount', () => {
  const quote = quoteCompetitionFee({
    ...base,
    feeSchedule: {
      windows: [
        {
          id: 'earlyBird',
          label: 'Early bird',
          enabled: true,
          percent: 30,
          until: '2026-10-05T16:00:00.000Z',
          audiences: { junior: true, student: false, official: false, activityIds: [] },
        },
        { id: 'standard', label: 'Энгийн бүртгэл', enabled: true, percent: 15, until: null },
      ],
    },
  }, {
    now: new Date('2026-10-01T12:00:00.000Z'),
    member: { MemberType: { category: 'official' } },
  });
  assert.equal(quote.window, 'standard');
  assert.equal(quote.payableFee, 85000);
});

test('junior checkbox on a window applies that window percent', () => {
  const quote = quoteCompetitionFee({
    ...base,
    feeSchedule: {
      windows: [
        {
          id: 'earlyBird',
          label: 'Early bird',
          enabled: true,
          percent: 30,
          until: '2026-10-05T16:00:00.000Z',
          audiences: { junior: true, student: false, official: false, activityIds: [] },
        },
      ],
    },
  }, {
    now: new Date('2026-10-01T12:00:00.000Z'),
    member: { MemberType: { category: 'junior' } },
  });
  assert.equal(quote.window, 'earlyBird');
  assert.equal(quote.payableFee, 70000);
});

test('activity checkbox on a window matches program members', () => {
  const quote = quoteCompetitionFee({
    ...base,
    feeSchedule: {
      windows: [
        {
          id: 'earlyBird',
          label: 'Early bird',
          enabled: true,
          percent: 30,
          until: '2026-10-05T16:00:00.000Z',
          audiences: { junior: false, student: false, official: false, activityIds: ['smdp'] },
        },
      ],
    },
  }, {
    now: new Date('2026-10-01T12:00:00.000Z'),
    member: { MemberType: { category: 'official' }, developmentActivityId: 'smdp' },
  });
  assert.equal(quote.payableFee, 70000);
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
});

test('sanitize keeps audiences on windows', () => {
  const clean = sanitizeFeeSchedule({
    windows: [
      {
        label: 'Early bird',
        enabled: true,
        percent: 30,
        audiences: { junior: true, activityIds: ['smdp', 'smdp', ''] },
      },
    ],
  });
  assert.equal(clean.windows[0].audiences.junior, true);
  assert.deepEqual(clean.windows[0].audiences.activityIds, ['smdp']);
  assert.equal(clean.groups, undefined);
});
