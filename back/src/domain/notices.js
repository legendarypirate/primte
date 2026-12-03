function normalizeIds(raw) {
  const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return [...new Set(list.map((id) => String(id || '').trim()).filter(Boolean))];
}

function normalizeMemberTypeIds(raw) {
  return normalizeIds(raw);
}

function noticeMemberIds(notice) {
  return normalizeIds(notice?.memberIds);
}

function noticeTargetsEveryone(notice) {
  return noticeMemberIds(notice).length === 0 && normalizeMemberTypeIds(notice?.memberTypeIds).length === 0;
}

function noticeVisibleToTypeIds(notice, typeIds) {
  if (noticeMemberIds(notice).length) return false;
  if (noticeTargetsEveryone(notice)) return true;
  const targets = new Set(normalizeMemberTypeIds(notice?.memberTypeIds));
  return normalizeMemberTypeIds(typeIds).some((id) => targets.has(id));
}

function noticeVisibleToAudience(notice, { memberId, typeIds, childMemberIds } = {}) {
  const targetedMembers = noticeMemberIds(notice);
  if (targetedMembers.length) {
    const ids = new Set(normalizeIds([memberId, ...(childMemberIds || [])]));
    return targetedMembers.some((id) => ids.has(id));
  }
  return noticeVisibleToTypeIds(notice, typeIds);
}

function filterNoticesForTypeIds(notices, typeIds) {
  return (notices || []).filter((notice) => noticeVisibleToTypeIds(notice, typeIds));
}

function filterNoticesForAudience(notices, audience) {
  return (notices || []).filter((notice) => noticeVisibleToAudience(notice, audience));
}

module.exports = {
  normalizeIds,
  normalizeMemberTypeIds,
  noticeMemberIds,
  noticeTargetsEveryone,
  noticeVisibleToTypeIds,
  noticeVisibleToAudience,
  filterNoticesForTypeIds,
  filterNoticesForAudience,
};
