const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  isPaidItem,
  parseCreateResponse,
  parseCheckResponse,
  parseNotifyPayload,
  notifyXmlResponse,
} = require('./mostMoney');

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

test('notify XML template maps billId and paymentId', () => {
  const parsed = parseNotifyPayload(`
<data>
    <retType>0</retType>
    <retDesc>Success</retDesc>
    <paymentId>814288</paymentId>
    <bankTxnId>73089081</bankTxnId>
    <bankTxnDate>2022-02-18 14:16:50</bankTxnDate>
    <amount>28000</amount>
    <billId>285406</billId>
 </data>
`);
  assert.equal(parsed.success, true);
  assert.equal(parsed.paymentId, '814288');
  assert.equal(parsed.bankTxnId, '73089081');
  assert.equal(parsed.amount, '28000');
  assert.equal(parsed.billId, '285406');
});

test('notify accepts escaped XML and alternate field names', () => {
  const escaped = parseNotifyPayload(
    encodeURIComponent('<data><retType>0</retType><paymentId>9</paymentId><tranId>1</tranId><tranAmnt>5000</tranAmnt><invoiceId>abc</invoiceId></data>')
  );
  assert.equal(escaped.success, true);
  assert.equal(escaped.bankTxnId, '1');
  assert.equal(escaped.amount, '5000');
  assert.equal(escaped.billId, 'abc');
  const failed = parseNotifyPayload('<data><retType>1</retType><retDesc>Fail</retDesc></data>');
  assert.equal(failed.success, false);
  assert.match(notifyXmlResponse(0, 'Success'), /<retType>0<\/retType>/);
});
