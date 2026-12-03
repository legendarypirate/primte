const { Setting } = require('../models');
const {
  newClubQrToken,
  makeClubQrPayload,
  parseClubQrPayload,
  normalizeClubLocation,
} = require('../domain/attendance');

async function loadClubLocation() {
  const row = await Setting.findByPk('club_location');
  return normalizeClubLocation(row?.value || {});
}

async function saveClubLocation(value) {
  const next = normalizeClubLocation(value);
  await Setting.upsert({ key: 'club_location', value: next });
  return next;
}

async function loadClubQr() {
  const row = await Setting.findByPk('club_qr');
  let token = row?.value?.token;
  if (!token) {
    token = newClubQrToken();
    await Setting.upsert({ key: 'club_qr', value: { token } });
  }
  return { token, payload: makeClubQrPayload(token) };
}

function isCurrentClubQr(payload, token) {
  return parseClubQrPayload(payload) === token;
}

module.exports = {
  loadClubLocation,
  saveClubLocation,
  loadClubQr,
  isCurrentClubQr,
};
