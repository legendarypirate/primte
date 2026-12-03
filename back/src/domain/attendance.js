const GATE_PREFIX = 'PRIME-GATE';
const CLUB_QR_PAYLOAD = `${GATE_PREFIX}|CLUB`;
const DEFAULT_CLUB_CENTER = { latitude: 47.9189, longitude: 106.917 };
const DEFAULT_RADIUS_METERS = 100;

function attendanceHours(checkIn, checkOut) {
  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0;
  return Math.floor((end - start) / (60 * 60 * 1000));
}

function parseClubQrPayload(payload) {
  const value = String(payload || '').trim();
  return value === CLUB_QR_PAYLOAD ? 'CLUB' : null;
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
  CLUB_QR_PAYLOAD,
  DEFAULT_CLUB_CENTER,
  DEFAULT_RADIUS_METERS,
  attendanceHours,
  parseClubQrPayload,
  haversineMeters,
  normalizeClubLocation,
  assertWithinClub,
};
