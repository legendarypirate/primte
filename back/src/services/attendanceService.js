const { Op } = require('sequelize');
const { Attendance, Member } = require('../models');
const { attendanceHours } = require('../domain/attendance');
const { startOfClubDay, clubTime } = require('../domain/club');
const { awardTrainingHourXp } = require('./pointLedger');
const { loadClubStatus } = require('./clubStatus');

async function openSession(memberId) {
  return Attendance.findOne({
    where: { memberId, checkOutAt: null },
    order: [['createdAt', 'DESC']],
  });
}

function fail(message, statusCode = 409) {
  const err = new Error(message);
  err.statusCode = statusCode;
  throw err;
}

async function listPresentToday() {
  return Attendance.findAll({
    where: { checkOutAt: null, createdAt: { [Op.gte]: startOfClubDay() } },
    include: [{
      model: Member,
      attributes: ['id', 'name', 'firstName', 'lastName', 'memberCode', 'avatarUrl'],
    }],
    order: [['createdAt', 'ASC']],
  });
}

async function closeSession(member, open, checkOutAt, { autoClosed = false } = {}) {
  const hours = attendanceHours(open.createdAt, checkOutAt);
  const range = `${clubTime(open.createdAt)}–${clubTime(checkOutAt)}`;
  await open.update({
    checkOutAt,
    title: hours >= 1 ? `Клубт ${hours} цаг` : 'Клубт ирсэн',
    note: autoClosed ? `${range} · Клуб хаагдсан` : range,
  });
  await open.reload();
  let xpAwarded = 0;
  if (hours >= 1) {
    const awarded = await awardTrainingHourXp(member, open, { hours });
    if (awarded) xpAwarded = hours;
  }
  return { hours, xpAwarded, attendance: open };
}

async function checkOutAllPresent() {
  const todayStart = startOfClubDay();
  const now = new Date();
  const rows = await Attendance.findAll({
    where: { checkOutAt: null },
    include: [{ model: Member }],
    order: [['createdAt', 'ASC']],
  });
  const closed = [];
  const seen = new Set();
  for (const row of rows) {
    const isToday = new Date(row.createdAt) >= todayStart;
    const member = row.Member;
    if (isToday) {
      if (member) {
        await closeSession(member, row, now, { autoClosed: true });
      } else {
        await row.update({
          checkOutAt: now,
          title: row.title || 'Клубт ирсэн',
          note: 'Клуб хаагдсан',
        });
      }
      if (row.memberId && !seen.has(row.memberId)) {
        seen.add(row.memberId);
        closed.push({ memberId: row.memberId, attendanceId: row.id });
      }
    } else {
      await row.update({
        checkOutAt: row.createdAt || now,
        note: row.note || 'Явсан бүртгэлгүй хаагдсан',
      });
    }
  }
  return closed;
}

async function checkIn(member) {
  const club = await loadClubStatus();
  if (club.open === false) {
    fail('Клуб хаалттай байна. Ирсэн бүртгэл хийх боломжгүй.', 403);
  }
  const open = await openSession(member.id);
  if (open) {
    const todayStart = startOfClubDay();
    if (new Date(open.createdAt) >= todayStart) {
      fail('Та аль хэдийн ирсэн бүртгэлтэй байна. Явсан товчийг дарна уу.');
    }
    await closeSession(member, open, todayStart);
  }
  const row = await Attendance.create({
    memberId: member.id,
    kind: 'club',
    title: 'Клубт ирсэн',
    note: 'Клубт ирсэн',
  });
  return {
    action: 'check_in',
    message: 'Ирсэн цаг бүртгэгдлээ.',
    hours: 0,
    xpAwarded: 0,
    attendance: row,
  };
}

async function checkOut(member) {
  const open = await openSession(member.id);
  if (!open) fail('Ирсэн бүртгэл олдсонгүй. Эхлээд клубын QR-ээ уншуулна уу.');
  const closed = await closeSession(member, open, new Date());
  const { hours, xpAwarded } = closed;
  return {
    action: 'check_out',
    message: hours >= 1
      ? `Явсан бүртгэгдлээ. ${hours} цаг = +${hours} XP`
      : 'Явсан бүртгэгдлээ. 1 цаг хүрээгүй тул XP нэмэгдсэнгүй.',
    hours,
    xpAwarded,
    attendance: closed.attendance,
  };
}

async function applyGate(member, direction) {
  if (direction === 'OUT') return checkOut(member);
  return checkIn(member);
}

function serializeSession(row) {
  if (!row) return null;
  return {
    id: row.id,
    arrivedAt: row.createdAt,
    checkOutAt: row.checkOutAt,
    hours: row.checkOutAt ? attendanceHours(row.createdAt, row.checkOutAt) : 0,
    title: row.title,
  };
}

module.exports = {
  openSession,
  listPresentToday,
  checkIn,
  checkOut,
  checkOutAllPresent,
  applyGate,
  serializeSession,
  clubTime,
};
