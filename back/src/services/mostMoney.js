const HOSTS = {
  STAGING: 'http://202.21.105.150:40652/resources/merch/v1.0',
  PROD: 'https://j2me.mostmoney.mn:9092/resources/merch/v1.0',
};

function getConfig() {
  const env = String(process.env.MOST_ENV || 'PROD').toUpperCase();
  const host = HOSTS[env] || process.env.MOST_HOST || HOSTS.PROD;
  return {
    apiKey: String(process.env.MOST_API_KEY || '').trim(),
    payeeCode: String(process.env.MOST_PAYEE_CODE || '').trim(),
    posNo: String(process.env.MOST_POS_NO || '1').trim() || '1',
    host: String(host).replace(/\/$/, ''),
  };
}

function isConfigured() {
  const cfg = getConfig();
  return Boolean(cfg.apiKey && cfg.payeeCode);
}

function assertConfigured() {
  if (!isConfigured()) {
    const err = new Error('MOST төлбөрийн тохиргоо дутуу байна.');
    err.statusCode = 500;
    throw err;
  }
}

function isPaidItem(item) {
  if (!item || typeof item !== 'object') return false;
  return Number(item.responseCode) === 0;
}

function parseCreateResponse(data) {
  if (!data || typeof data !== 'object') {
    const err = new Error('MOST хариу хоосон.');
    err.statusCode = 502;
    throw err;
  }
  if (Number(data.responseCode) !== 0 || !data.qrCode) {
    const err = new Error(data.responseDesc || `MOST QR үүсгэж чадсангүй (${data.responseCode ?? 'unknown'}).`);
    err.statusCode = 502;
    throw err;
  }
  return {
    qrCode: String(data.qrCode),
    qrLink: data.qrLink ? String(data.qrLink) : '',
    qpayAccountId: data.qpayAccountId ? String(data.qpayAccountId) : null,
    responseDesc: data.responseDesc ? String(data.responseDesc) : '',
  };
}

function parseCheckResponse(data) {
  const list = Array.isArray(data?.qrList)
    ? data.qrList
    : Array.isArray(data?.data)
      ? data.data
      : Array.isArray(data)
        ? data
        : data
          ? [data]
          : [];
  const item = list[0] || null;
  return {
    paid: isPaidItem(item),
    item,
    responseCode: data?.responseCode,
    responseDesc: data?.responseDesc || item?.responseDesc || '',
  };
}

async function mostRequest(path, body) {
  assertConfigured();
  const cfg = getConfig();
  const res = await fetch(`${cfg.host}${path}`, {
    method: 'POST',
    headers: {
      APIKEY: cfg.apiKey,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      LANG: 'MN',
    },
    body: JSON.stringify({
      payeeCode: cfg.payeeCode,
      posNo: cfg.posNo,
      ...body,
    }),
    signal: AbortSignal.timeout(20000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok && data && Number(data.responseCode) !== 0 && !data.qrCode && !data.qrList) {
    const err = new Error(data.responseDesc || data.message || `MOST HTTP ${res.status}`);
    err.statusCode = 502;
    throw err;
  }
  return data;
}

async function createQr({ tranAmnt, tranDesc, invoiceId, paidLimit = 1, tranCur = 'MNT' }) {
  const data = await mostRequest('/createqr', {
    tranAmnt: Math.round(Number(tranAmnt) || 0),
    tranDesc: String(tranDesc || 'PRIME').slice(0, 255),
    invoiceId: String(invoiceId || '').slice(0, 100),
    paidLimit: Math.max(1, Math.round(Number(paidLimit) || 1)),
    tranCur: String(tranCur || 'MNT').slice(0, 3),
  });
  return parseCreateResponse(data);
}

async function checkQr(qrCode) {
  const data = await mostRequest('/checkqr', {
    qrCode: Array.isArray(qrCode) ? qrCode : [qrCode],
  });
  return parseCheckResponse(data);
}

async function cancelQr(qrCode) {
  if (!qrCode) return { cancelled: false };
  const data = await mostRequest('/cancelqr', {
    qrCode: Array.isArray(qrCode) ? qrCode : [qrCode],
  });
  const item = Array.isArray(data?.qrList) ? data.qrList[0] : data;
  return { cancelled: Number(item?.responseCode) === 0, item };
}

module.exports = {
  HOSTS,
  getConfig,
  isConfigured,
  assertConfigured,
  isPaidItem,
  parseCreateResponse,
  parseCheckResponse,
  createQr,
  checkQr,
  cancelQr,
};
