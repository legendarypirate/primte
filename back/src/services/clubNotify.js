const { Notice } = require('../models');
const { broadcastToAllUsers, broadcastToMembers, CLUB_TOPIC } = require('./pushBroadcast');

function clubStatusCopy(open) {
  if (open) {
    return {
      title: 'PRIME клуб нээгдлээ',
      body: 'Гишүүд клубт нэвтрэх боломжтой.',
    };
  }
  return {
    title: 'PRIME клуб хаагдлаа',
    body: 'Явсан бүртгэл автоматаар хийгдлээ. Клуб хаагдсан байна.',
  };
}

async function notifyClubStatus(open, { memberIds } = {}) {
  const isOpen = Boolean(open);
  const { title, body } = clubStatusCopy(isOpen);
  const data = { type: 'club', open: isOpen ? 'true' : 'false' };

  if (isOpen) {
    try {
      await Notice.create({ title, body, published: true });
    } catch (err) {
      console.error('FCM: failed to create club notice', err);
    }
    return broadcastToAllUsers({ title, body, data });
  }

  const ids = [...new Set((memberIds || []).filter(Boolean))];
  if (!ids.length) {
    console.log('FCM: club closed — no present members to notify');
    return { skipped: true, successCount: 0, failureCount: 0, tokenCount: 0 };
  }

  return broadcastToMembers(ids, {
    title,
    body,
    data: { ...data, audience: 'present' },
    includeParents: false,
  });
}

module.exports = { notifyClubStatus, clubStatusCopy, CLUB_TOPIC };
