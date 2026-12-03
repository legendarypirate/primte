const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  attendanceHours,
  makeClubQrPayload,
  parseClubQrPayload,
  haversineMeters,
  normalizeClubLocation,
  assertWithinClub,
  DEFAULT_RADIUS_METERS,
} = require('./attendance');

test('full hours between check-in and check-out become XP hours', () => {
  assert.equal(attendanceHours('2026-10-28T10:00:00Z', '2026-10-28T11:00:00Z'), 1);
  assert.equal(attendanceHours('2026-10-28T10:00:00Z', '2026-10-28T12:50:00Z'), 2);
  assert.equal(attendanceHours('2026-10-28T10:00:00Z', '2026-10-28T10:59:00Z'), 0);
  assert.equal(attendanceHours('2026-10-28T12:00:00Z', '2026-10-28T11:00:00Z'), 0);
});

test('club QR payload verifies and does not expire', () => {
  const token = 'club-token-abc';
  const payload = makeClubQrPayload(token);
  assert.equal(parseClubQrPayload(payload), token);
  assert.equal(parseClubQrPayload('PRIME|4007|1'), null);
  assert.equal(parseClubQrPayload(payload.replace('|CLUB|', '|IN|')), null);
  assert.equal(parseClubQrPayload(`${payload}x`), null);
});

test('club geofence accepts nearby points and rejects far ones', () => {
  const loc = normalizeClubLocation({ latitude: 47.9189, longitude: 106.917, radiusMeters: 100 });
  assert.equal(loc.radiusMeters, DEFAULT_RADIUS_METERS);
  const near = assertWithinClub(47.91895, 106.91705, loc);
  assert.ok(near.distanceMeters <= loc.radiusMeters);
  assert.equal(Math.round(haversineMeters(47.9189, 106.917, 47.9189, 106.917)), 0);
  assert.throws(
    () => assertWithinClub(47.93, 106.94, loc),
    (err) => err.statusCode === 403
  );
  assert.throws(
    () => assertWithinClub(null, null, loc),
    (err) => err.statusCode === 400
  );
});
