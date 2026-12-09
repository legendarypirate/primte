const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isPaidItem, parseCreateResponse, parseCheckResponse } = require('./mostMoney');

test('create response requires qrCode and responseCode 0', () => {
  const parsed = parseCreateResponse({
    responseCode: 0,
    responseDesc: 'QR EMV code is generated.',
    qrCode: '000201',
    qrLink: 'https://customer.mostmoney.mn/deeplink',
    qpayAccountId: '80396173',
  });
  assert.equal(parsed.qrCode, '000201');
  assert.equal(parsed.qpayAccountId, '80396173');
  assert.throws(() => parseCreateResponse({ responseCode: 41000225, responseDesc: 'Системд нэвтрээгүй байна' }));
});

test('check response treats responseCode 0 as paid', () => {
  assert.equal(isPaidItem({ responseCode: 0, paymentId: 'p1' }), true);
  assert.equal(isPaidItem({ responseCode: 1, responseDesc: 'pending' }), false);
  const paid = parseCheckResponse({
    responseCode: 0,
    qrList: [{ responseCode: 0, paymentId: 'abc', tranAmnt: 100 }],
  });
  assert.equal(paid.paid, true);
  assert.equal(paid.item.paymentId, 'abc');
  const pending = parseCheckResponse({
    qrList: [{ responseCode: 9, responseDesc: 'Not paid' }],
  });
  assert.equal(pending.paid, false);
});
