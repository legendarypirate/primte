const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  startOfClubDay,
  mergeClubStatus,
  clubTime,
  clubWeekday,
  clubDateKey,
  clubMonthRange,
  clubYearMonth,
  parseClubDateTime,
  clubDateTimeInput,
  shiftClubDate,
  normalizeClock,
  normalizeClubHours,
  normalizeClubDates,
} = require('./club');

test('startOfClubDay is midnight in Ulaanbaatar', () => {
  const start = startOfClubDay(new Date('2026-10-28T02:30:00.000Z'));
  assert.equal(start.toISOString(), '2026-10-27T16:00:00.000Z');
});

test('clubWeekday uses Ulaanbaatar calendar day', () => {
  assert.equal(clubWeekday(new Date('2026-10-28T02:30:00.000Z')), 3);
});

test('normalizeClock pads and rejects invalid times', () => {
  assert.equal(normalizeClock('9:05'), '09:05');
  assert.equal(normalizeClock('10:00:00'), '10:00');
  assert.equal(normalizeClock('24:00', '10:00'), '10:00');
  assert.equal(normalizeClock('abc', '22:00'), '22:00');
});

test('normalizeClubHours fills seven days and keeps closed days', () => {
  const hours = normalizeClubHours([
    { weekday: 7, open: false, start: '11:00', end: '18:00' },
    { weekday: 1, open: true, start: '9:00', end: '21:30' },
  ]);
  assert.equal(hours.length, 7);
  assert.deepEqual(hours[0], { weekday: 1, open: true, start: '09:00', end: '21:30' });
  assert.deepEqual(hours[6], { weekday: 7, open: false, start: '11:00', end: '18:00' });
  assert.equal(hours[2].weekday, 3);
  assert.equal(hours[2].open, true);
});

test('shiftClubDate moves by calendar days', () => {
  assert.equal(shiftClubDate('2026-10-28', 1), '2026-10-29');
  assert.equal(clubDateKey(new Date('2026-10-28T02:30:00.000Z')), '2026-10-28');
});

test('normalizeClubDates keeps valid future days and drops bad keys', () => {
  const dates = normalizeClubDates(
    [
      { date: '2026-10-27', open: false, start: '10:00', end: '12:00' },
      { date: '2026.10.29', open: true, start: '11:00', end: '19:00' },
      { date: 'not-a-date', open: true },
    ],
    { fromDate: '2026-10-28' },
  );
  assert.deepEqual(dates, [{ date: '2026-10-29', open: true, start: '11:00', end: '19:00' }]);
});

test('mergeClubStatus uses live attendance, weekly hours, and date overrides', () => {
  const now = new Date('2026-10-28T02:30:00.000Z');
  const merged = mergeClubStatus(
    {
      open: false,
      todayCount: 12,
      capacity: 40,
      hours: [{ weekday: 3, open: false, start: '12:00', end: '18:00' }],
      dates: [{ date: '2026-10-29', open: false, start: '09:00', end: '13:00' }],
    },
    { todayCount: 3, now },
  );
  assert.equal(merged.open, false);
  assert.equal(merged.todayCount, 3);
  assert.equal(merged.capacity, 40);
  assert.equal(merged.hours.length, 7);
  assert.equal(merged.hours[0].today, true);
  assert.equal(merged.hours[0].date, '2026-10-28');
  assert.equal(merged.hours[0].label, 'Лхагва');
  assert.equal(merged.hours[0].open, false);
  assert.equal(merged.hours[0].start, '12:00');
  assert.equal(merged.hours[1].date, '2026-10-29');
  assert.equal(merged.hours[1].open, false);
  assert.equal(merged.hours[1].start, '09:00');
  assert.equal(merged.hours[1].special, true);
  assert.equal(merged.weeklyHours[2].label, 'Лхагва');
  assert.equal(merged.dates[0].date, '2026-10-29');

  const fallback = mergeClubStatus({}, { todayCount: 0, now });
  assert.equal(fallback.open, true);
  assert.equal(fallback.todayCount, 0);
  assert.equal(fallback.capacity, 40);
  assert.equal(fallback.hours[0].start, '10:00');
  assert.equal(fallback.hours[0].end, '22:00');
  assert.equal(fallback.hours[0].date, '2026-10-28');
});

test('clubTime formats hours in Ulaanbaatar', () => {
  assert.equal(clubTime(new Date('2026-10-28T02:30:00.000Z')), '10:30');
});

test('clubMonthRange is Ulaanbaatar midnight, not UTC', () => {
  const { start, end } = clubMonthRange(2026, 12);
  assert.equal(start.toISOString(), '2026-11-30T16:00:00.000Z');
  assert.equal(end.toISOString(), '2026-12-31T16:00:00.000Z');
});

test('naive datetime-local is Ulaanbaatar, not UTC', () => {
  const date = parseClubDateTime('2026-12-03T22:30');
  assert.equal(date.toISOString(), '2026-12-03T14:30:00.000Z');
  assert.equal(clubDateTimeInput(date), '2026-12-03T22:30');
});

test('ISO timestamps keep their instant', () => {
  const date = parseClubDateTime('2026-12-03T22:30:00.000Z');
  assert.equal(date.toISOString(), '2026-12-03T22:30:00.000Z');
  assert.equal(clubDateTimeInput(date), '2026-12-04T06:30');
});
