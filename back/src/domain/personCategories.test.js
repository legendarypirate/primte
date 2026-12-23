const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  DEFAULT_PERSON_CATEGORIES,
  isFemale,
  memberEligibleFor,
  eligiblePersonCategories,
  ageOnDate,
} = require('./personCategories');

function cat(code) {
  return DEFAULT_PERSON_CATEGORIES.find((row) => row.code === code);
}

test('female gender aliases', () => {
  assert.equal(isFemale('эм'), true);
  assert.equal(isFemale('Эмэгтэй'), true);
  assert.equal(isFemale('female'), true);
  assert.equal(isFemale('эр'), false);
});

test('Grand Junior lasts until 31 Dec of the year they turn 14', () => {
  const row = cat('grand_junior');
  assert.equal(memberEligibleFor(row, { birthday: '2012-06-01' }, '2026-05-01'), true);
  assert.equal(memberEligibleFor(row, { birthday: '2012-06-01' }, '2026-12-31'), true);
  assert.equal(memberEligibleFor(row, { birthday: '2012-06-01' }, '2027-01-01'), false);
});

test('Super Junior lasts until 31 Dec of the year they turn 18', () => {
  const row = cat('super_junior');
  assert.equal(memberEligibleFor(row, { birthday: '2008-03-10' }, '2026-08-01'), true);
  assert.equal(memberEligibleFor(row, { birthday: '2008-03-10' }, '2027-01-02'), false);
});

test('Junior lasts until 31 Dec of the year they turn 21', () => {
  const row = cat('junior');
  assert.equal(memberEligibleFor(row, { birthday: '2005-11-01' }, '2026-04-01'), true);
  assert.equal(memberEligibleFor(row, { birthday: '2005-11-01' }, '2027-01-01'), false);
});

test('Senior is 50 or older on the first match day', () => {
  const row = cat('senior');
  assert.equal(ageOnDate(new Date('1976-01-01'), new Date('2026-06-01')), 50);
  assert.equal(memberEligibleFor(row, { birthday: '1976-01-01' }, '2026-06-01'), true);
  assert.equal(memberEligibleFor(row, { birthday: '1976-06-02' }, '2026-06-01'), false);
});

test('Super Senior 60 and Grand Senior 70', () => {
  assert.equal(memberEligibleFor(cat('super_senior'), { birthday: '1966-01-01' }, '2026-05-01'), true);
  assert.equal(memberEligibleFor(cat('super_senior'), { birthday: '1966-06-01' }, '2026-05-01'), false);
  assert.equal(memberEligibleFor(cat('grand_senior'), { birthday: '1956-01-01' }, '2026-05-01'), true);
});

test('Lady categories require female gender', () => {
  const lady = cat('lady');
  assert.equal(memberEligibleFor(lady, { gender: 'эм' }, '2026-05-01'), true);
  assert.equal(memberEligibleFor(lady, { gender: 'эр' }, '2026-05-01'), false);
  assert.equal(memberEligibleFor(cat('lady_junior'), { gender: 'эм', birthday: '2008-01-01' }, '2026-05-01'), true);
  assert.equal(memberEligibleFor(cat('lady_junior'), { gender: 'эр', birthday: '2008-01-01' }, '2026-05-01'), false);
});

test('a 13-year-old girl can take Grand Junior or elect Super Junior / Junior, plus Lady variants', () => {
  const member = { birthday: '2013-06-01', gender: 'эм' };
  const match = '2026-09-01';
  const codes = eligiblePersonCategories(DEFAULT_PERSON_CATEGORIES, member, match).map((row) => row.code);
  assert.ok(codes.includes('uncategorized'));
  assert.ok(codes.includes('lady'));
  assert.ok(codes.includes('grand_junior'));
  assert.ok(codes.includes('lady_grand_junior'));
  assert.ok(codes.includes('super_junior'));
  assert.ok(codes.includes('junior'));
  assert.equal(codes.includes('senior'), false);
});

test('uncategorized is always eligible', () => {
  assert.equal(memberEligibleFor(cat('uncategorized'), {}, '2026-01-01'), true);
});

test('junior program member without birthday can take youth categories and Lady', () => {
  const member = { gender: 'эм', MemberType: { category: 'junior' } };
  assert.equal(memberEligibleFor(cat('grand_junior'), member, '2026-09-01'), true);
  assert.equal(memberEligibleFor(cat('super_junior'), member, '2026-09-01'), true);
  assert.equal(memberEligibleFor(cat('lady'), member, '2026-09-01'), true);
  assert.equal(memberEligibleFor(cat('senior'), member, '2026-09-01'), false);
});
