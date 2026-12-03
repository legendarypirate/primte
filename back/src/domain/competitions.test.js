const { test } = require('node:test');
const assert = require('node:assert/strict');
const { resolveCompetitionStatus } = require('./competitions');

test('past after the last event day in Ulaanbaatar', () => {
  assert.equal(
    resolveCompetitionStatus(
      { eventDate: '2026-12-01', eventEndDate: '2026-12-02' },
      new Date('2026-12-03T00:00:00+08:00'),
    ),
    'past',
  );
});

test('still open on the last event day', () => {
  assert.equal(
    resolveCompetitionStatus(
      { eventDate: '2026-12-03' },
      new Date('2026-12-03T21:00:00+08:00'),
    ),
    'open',
  );
});

test('upcoming before registration opens', () => {
  assert.equal(
    resolveCompetitionStatus(
      {
        eventDate: '2026-12-20',
        registrationOpenAt: '2026-12-10T10:00:00+08:00',
      },
      new Date('2026-12-03T22:30:00+08:00'),
    ),
    'upcoming',
  );
});

test('open during the registration window', () => {
  assert.equal(
    resolveCompetitionStatus(
      {
        eventDate: '2026-12-20',
        registrationOpenAt: '2026-12-03T22:30:00+08:00',
        registrationCloseAt: '2026-12-10T22:30:00+08:00',
      },
      new Date('2026-12-04T12:00:00+08:00'),
    ),
    'open',
  );
});
