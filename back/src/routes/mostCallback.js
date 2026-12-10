const express = require('express');
const { parseNotifyPayload, notifyXmlResponse } = require('../services/mostMoney');
const { applyMostNotify } = require('../services/orderCheckout');

const router = express.Router();
const xmlParser = express.text({ type: ['application/xml', 'text/xml', 'text/plain', '*/*'], limit: '1mb' });

function sendXml(res, retType, retDesc, status = 200) {
  res.status(status).type('application/xml').send(notifyXmlResponse(retType, retDesc));
}

function maybeJson(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) return text;
  try {
    return JSON.parse(trimmed);
  } catch {
    return text;
  }
}

function objectToMaybeXml(body) {
  const keys = Object.keys(body || {});
  if (!keys.length) return body;
  const first = keys[0];
  if (first.startsWith('<') || first.startsWith('%3C') || /<data/i.test(first)) {
    return keys
      .map((key) => (body[key] === '' || body[key] == null ? key : `${key}=${body[key]}`))
      .join('&');
  }
  if (typeof body.data === 'string') return body.data;
  return body;
}

function payloadFromReq(req) {
  if (typeof req.body === 'string' && req.body.trim()) return maybeJson(req.body);
  if (req.body && typeof req.body === 'object') return objectToMaybeXml(req.body);
  return req.query || {};
}

async function handleMostNotify(req, res) {
  try {
    const parsed = parseNotifyPayload(payloadFromReq(req), req.query);
    if (!parsed.paymentId && !parsed.billId && !parsed.qrCode) {
      console.warn('MOST notify missing ids', { contentType: req.headers['content-type'] });
      return sendXml(res, 1, 'Missing payment data', 400);
    }
    const result = await applyMostNotify(parsed);
    if (!result.ok) {
      console.warn('MOST notify not applied', result.reason, {
        paymentId: parsed.paymentId,
        billId: parsed.billId,
      });
      return sendXml(res, 0, 'Accepted');
    }
    sendXml(res, 0, 'Success');
  } catch (err) {
    console.error('MOST notify failed', err);
    sendXml(res, 1, err.message || 'Error', 500);
  }
}

router.post('/callback', xmlParser, handleMostNotify);
router.get('/callback', handleMostNotify);

module.exports = router;
