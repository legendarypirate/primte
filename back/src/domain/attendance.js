const crypto = require('crypto');

const GATE_PREFIX = 'PRIME-GATE';
const DEFAULT_CLUB_CENTER = { latitude: 47.9189, longitude: 106.917 };
const DEFAULT_RADIUS_METERS = 100;

function attendanceHours(checkIn, checkOut) {
  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0;
  return Math.floor((end - start) / (60 * 60 * 1000));
}

function gateSecret() {
  return process.env.JWT_SECRET || 'prime-club-jwt-secret-change-me';
}

function signClubToken(token) {
  return crypto.createHmac('sha256', gateSecret()).update(`${GATE_PREFIX}|CLUB|${token}`).digest('hex').slice(0, 20);
}

function newClubQrToken() {
  return crypto.randomBytes(16).toString('hex');
}

function makeClubQrPayload(token) {
  return `${GATE_PREFIX}|CLUB|${token}|${signClubToken(token)}`;
}

function parseClubQrPayload(payload) {
  const parts = String(payload || '').trim().split('|');
  if (parts.length !== 4 || parts[0] !== GATE_PREFIX || parts[1] !== 'CLUB') return null;
  const token = parts[2];
  const sig = parts[3];
  if (!token || sig !== signClubToken(token)) return null;
  return token;
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function normalizeClubLocation(value = {}) {
  const latitude = Number(value.latitude);
  const longitude = Number(value.longitude);
  const radius = Number(value.radiusMeters);
  return {
    latitude: Number.isFinite(latitude) ? latitude : DEFAULT_CLUB_CENTER.latitude,
    longitude: Number.isFinite(longitude) ? longitude : DEFAULT_CLUB_CENTER.longitude,
    radiusMeters: Number.isFinite(radius)
      ? Math.min(500, Math.max(50, Math.round(radius)))
      : DEFAULT_RADIUS_METERS,
    address: String(value.address || '').trim(),
  };
}

function fail(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  throw err;
}

function parseCoord(value) {
  if (value === null || value === undefined || value === '') return NaN;
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN;
}

function assertWithinClub(lat, lng, location) {
  const loc = normalizeClubLocation(location);
  const userLat = parseCoord(lat);
  const userLng = parseCoord(lng);
  if (!Number.isFinite(userLat) || !Number.isFinite(userLng)) {
    fail('Байршил олдсонгүй. GPS асаагаад дахин уншуулна уу.');
  }
  const distanceMeters = Math.round(haversineMeters(userLat, userLng, loc.latitude, loc.longitude));
  if (distanceMeters > loc.radiusMeters) {
    fail(`Клубын байршлаас ${distanceMeters}м зайтай байна (зөвшөөрөгдөх: ${loc.radiusMeters}м).`, 403);
  }
  return { distanceMeters, radiusMeters: loc.radiusMeters };
}

module.exports = {
  GATE_PREFIX,
  DEFAULT_CLUB_CENTER,
  DEFAULT_RADIUS_METERS,
  attendanceHours,
  newClubQrToken,
  makeClubQrPayload,
  parseClubQrPayload,
  haversineMeters,
  normalizeClubLocation,
  assertWithinClub,
};
