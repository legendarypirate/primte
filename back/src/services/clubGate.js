const { Setting } = require('../models');
const { parseClubQrPayload, normalizeClubLocation } = require('../domain/attendance');

async function loadClubLocation() {
  const row = await Setting.findByPk('club_location');
  return normalizeClubLocation(row?.value || {});
}

async function saveClubLocation(value) {
  const next = normalizeClubLocation(value);
  await Setting.upsert({ key: 'club_location', value: next });
  return next;
}

function isClubQr(payload) {
  return Boolean(parseClubQrPayload(payload));
}

module.exports = {
  loadClubLocation,
  saveClubLocation,
  isClubQr,
};
