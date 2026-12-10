const { Op } = require('sequelize');
const { sequelize, Product, Order, OrderItem, Payment, Transaction, Member } = require('../models');
const { formatDate, formatTime, publicUrl } = require('../utils/helpers');
const most = require('./mostMoney');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const EXPIRE_MS = 30 * 60 * 1000;

function paymentMethodLabel(method) {
  if (method === 'most') return 'MOST QR';
  if (method === 'wallet') return 'Wallet';
  if (method === 'qpay') return 'QPay';
  return method || 'Wallet';
}

function serializePayment(payment) {
  if (!payment) return null;
  return {
    id: payment.id,
    method: payment.method,
    methodLabel: paymentMethodLabel(payment.method),
    status: payment.status,
    amount: payment.amount,
    referenceId: payment.referenceId || payment.invoiceId || payment.id,
    invoiceId: payment.invoiceId,
    description: payment.description,
    qrCode: payment.qrCode || null,
    qrLink: payment.qrLink || null,
    qpayAccountId: payment.qpayAccountId || null,
    providerPaymentId: payment.providerPaymentId || null,
    paidAt: payment.paidAt || null,
    createdAt: payment.createdAt,
    dateLabel: formatDate(payment.createdAt),
    timeLabel: formatTime(payment.createdAt),
  };
}

function serializeOrder(order, req, extra = {}) {
  const payment = order.Payment || extra.payment || null;
  const member = order.Member;
  return {
    id: order.id,
    total: order.total,
    status: order.status,
    paymentMethod: order.paymentMethod || (payment?.method === 'most' ? 'most' : 'wallet'),
    paymentMethodLabel: paymentMethodLabel(order.paymentMethod || payment?.method || 'wallet'),
    createdAt: order.createdAt,
    dateLabel: formatDate(order.createdAt),
    timeLabel: formatTime(order.createdAt),
    items: (order.items || []).map((item) => ({
      id: item.id,
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: publicUrl(req, item.Product?.imageUrl),
    })),
    payment: serializePayment(payment),
    Member: member
      ? { id: member.id, name: member.name, memberCode: member.memberCode }
      : extra.member
        ? { id: extra.member.id, name: extra.member.name, memberCode: extra.member.memberCode }
        : undefined,
  };
}

async function prepareCartItems(rawItems) {
  const items = Array.isArray(rawItems) ? rawItems : [];
  if (!items.length) {
    const err = new Error('Сагс хоосон.');
    err.statusCode = 400;
    throw err;
  }
  const products = await Product.findAll({
    where: { id: items.map((i) => i.productId).filter(Boolean) },
  });
  const map = Object.fromEntries(products.map((p) => [p.id, p]));
  let total = 0;
  const lines = [];
  for (const item of items) {
    const product = map[item.productId];
    if (!product) {
      const err = new Error('Бүтээгдэхүүн боломжгүй.');
      err.statusCode = 400;
      throw err;
    }
    const qty = Math.max(1, Math.round(Number(item.quantity || 1)));
    const stock = Math.max(0, Number(product.stock) || 0);
    if (stock < qty) {
      const err = new Error(stock <= 0 ? `${product.name} дууссан.` : `${product.name} үлдэгдэл хүрэлцэхгүй.`);
      err.statusCode = 400;
      throw err;
    }
    total += product.price * qty;
    lines.push({ product, qty });
  }
  return { total, lines };
}

async function writeOrderItems(order, lines, { debitWallet, memberId, titleSuffix, transaction: t }) {
  for (const row of lines) {
    await OrderItem.create(
      {
        orderId: order.id,
        productId: row.product.id,
        name: row.product.name,
        price: row.product.price,
        quantity: row.qty,
      },
      { transaction: t }
    );
    if (debitWallet) {
      await Transaction.create(
        {
          memberId,
          title: titleSuffix ? `${row.product.name} (${titleSuffix})` : row.product.name,
          amount: -(row.product.price * row.qty),
          kind: 'purchase',
        },
        { transaction: t }
      );
    }
    const nextStock = Math.max(0, Number(row.product.stock || 0) - row.qty);
    await row.product.update({ stock: nextStock, inStock: nextStock > 0 }, { transaction: t });
  }
}

async function restoreStock(order, t) {
  const items = await OrderItem.findAll({ where: { orderId: order.id }, transaction: t });
  for (const item of items) {
    if (!item.productId) continue;
    const product = await Product.findByPk(item.productId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!product) continue;
    const nextStock = Math.max(0, Number(product.stock || 0) + Number(item.quantity || 0));
    await product.update({ stock: nextStock, inStock: nextStock > 0 }, { transaction: t });
  }
}

async function loadOrderBundle(orderId, memberId) {
  const where = { id: orderId };
  if (memberId) where.memberId = memberId;
  return Order.findOne({
    where,
    include: [
      { model: OrderItem, as: 'items', include: [Product] },
      Payment,
      Member,
    ],
  });
}

async function createWalletOrder(member, rawItems) {
  await cancelOpenMostCheckouts(member.id);
  const { total, lines } = await prepareCartItems(rawItems);
  if (member.walletBalance < total) {
    const err = new Error('Үлдэгдэл хүрэлцэхгүй.');
    err.statusCode = 400;
    throw err;
  }
  let order;
  await sequelize.transaction(async (t) => {
    order = await Order.create(
      { memberId: member.id, total, status: 'paid', paymentMethod: 'wallet' },
      { transaction: t }
    );
    await writeOrderItems(order, lines, { debitWallet: true, memberId: member.id, transaction: t });
    await member.decrement('walletBalance', { by: total, transaction: t });
  });
  await member.reload();
  const loaded = await loadOrderBundle(order.id, member.id);
  return { order: loaded, member };
}

async function cancelPendingOrder(order, { skipMostCancel = false } = {}) {
  if (!order || order.status !== 'pending') return order;
  const payment = order.Payment || (await Payment.findOne({ where: { orderId: order.id } }));
  if (!skipMostCancel && payment?.qrCode) {
    try {
      await most.cancelQr(payment.qrCode);
    } catch {
      // local cancel still proceeds
    }
  }
  await sequelize.transaction(async (t) => {
    const locked = await Order.findByPk(order.id, {
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    if (!locked || locked.status !== 'pending') return;
    await restoreStock(locked, t);
    await locked.update({ status: 'cancelled' }, { transaction: t });
    if (payment) {
      await payment.update({ status: 'failed' }, { transaction: t });
    }
  });
  return loadOrderBundle(order.id);
}

async function cancelOpenMostCheckouts(memberId) {
  const open = await Order.findAll({
    where: { memberId, status: 'pending', paymentMethod: 'most' },
    include: [Payment, { model: OrderItem, as: 'items' }],
  });
  for (const order of open) {
    await cancelPendingOrder(order);
  }
}

async function fulfillMostOrder(order, payment, mostItem) {
  if (!order || order.status !== 'pending') return order;
  await sequelize.transaction(async (t) => {
    const locked = await Order.findByPk(order.id, { transaction: t, lock: t.LOCK.UPDATE });
    if (!locked || locked.status !== 'pending') return;
    const pay = await Payment.findByPk(payment.id, { transaction: t, lock: t.LOCK.UPDATE });
    const items = await OrderItem.findAll({ where: { orderId: locked.id }, transaction: t });
    for (const item of items) {
      await Transaction.create(
        {
          memberId: locked.memberId,
          title: `${item.name} (MOST)`,
          amount: -(item.price * item.quantity),
          kind: 'purchase',
        },
        { transaction: t }
      );
    }
    await locked.update({ status: 'paid' }, { transaction: t });
    await pay.update(
      {
        status: 'paid',
        paidAt: new Date(),
        providerPaymentId: mostItem?.paymentId || mostItem?.tranId || pay.providerPaymentId,
      },
      { transaction: t }
    );
  });
  return loadOrderBundle(order.id);
}

async function syncMostPayment(payment, { memberId } = {}) {
  if (!payment) return null;
  if (payment.status === 'paid' || payment.status === 'failed') {
    return loadOrderBundle(payment.orderId, memberId);
  }
  const order = payment.Order || (await loadOrderBundle(payment.orderId, memberId));
  if (order && Date.now() - new Date(order.createdAt).getTime() > EXPIRE_MS) {
    return cancelPendingOrder(order);
  }
  if (!payment.qrCode) {
    const err = new Error('QR код олдсонгүй.');
    err.statusCode = 400;
    throw err;
  }
  const checked = await most.checkQr(payment.qrCode);
  if (checked.paid) {
    return fulfillMostOrder(order, payment, checked.item);
  }
  return order;
}

async function confirmMostCallback(orderId, memberId) {
  const order = await loadOrderBundle(orderId, memberId);
  if (!order) return null;
  if (order.paymentMethod !== 'most' || !order.Payment) return order;
  return syncMostPayment(order.Payment, { memberId });
}

function notifyLookupValues(parsed) {
  return [...new Set(
    [parsed?.billId, parsed?.invoiceId, parsed?.paymentId, parsed?.qrCode]
      .map((value) => String(value || '').trim())
      .filter(Boolean)
  )];
}

async function findPaymentFromNotify(parsed) {
  const values = notifyLookupValues(parsed);
  if (!values.length) return null;
  const uuids = values.filter((value) => UUID_RE.test(value));
  const where = {
    method: 'most',
    [Op.or]: [
      ...(uuids.length ? [{ id: uuids }] : []),
      { invoiceId: values },
      { referenceId: values },
      { providerPaymentId: values },
      { qrCode: values },
    ],
  };
  return Payment.findOne({
    where,
    include: [Order],
    order: [['createdAt', 'DESC']],
  });
}

async function applyMostNotify(parsed) {
  if (!parsed?.success) {
    return { ok: false, reason: parsed?.retDesc || 'not success' };
  }
  const payment = await findPaymentFromNotify(parsed);
  if (!payment) return { ok: false, reason: 'payment not found' };
  if (parsed.paymentId && !payment.providerPaymentId) {
    await payment.update({ providerPaymentId: String(parsed.paymentId) });
  }
  const order = await syncMostPayment(payment);
  return { ok: true, order, payment };
}

async function refreshMemberPendingOrders(memberId) {
  const pending = await Order.findAll({
    where: { memberId, status: 'pending', paymentMethod: 'most' },
    include: [Payment, { model: OrderItem, as: 'items' }],
  });
  for (const order of pending) {
    if (!order.Payment) continue;
    try {
      await syncMostPayment(order.Payment, { memberId });
    } catch (err) {
      console.warn('MOST callback check failed', order.id, err.message);
    }
  }
}

async function refreshPendingPayments({ limit = 20 } = {}) {
  const pending = await Payment.findAll({
    where: { method: 'most', status: 'pending' },
    include: [Order],
    order: [['createdAt', 'ASC']],
    limit,
  });
  for (const payment of pending) {
    try {
      await syncMostPayment(payment);
    } catch (err) {
      console.warn('MOST callback check failed', payment.id, err.message);
    }
  }
}

async function createMostCheckout(member, rawItems) {
  most.assertConfigured();
  await cancelOpenMostCheckouts(member.id);
  const { total, lines } = await prepareCartItems(rawItems);

  let order;
  let payment;
  await sequelize.transaction(async (t) => {
    order = await Order.create(
      { memberId: member.id, total, status: 'pending', paymentMethod: 'most' },
      { transaction: t }
    );
    await writeOrderItems(order, lines, { debitWallet: false, memberId: member.id, transaction: t });
    payment = await Payment.create(
      {
        parentId: null,
        memberId: member.id,
        orderId: order.id,
        amount: total,
        method: 'most',
        status: 'pending',
        purpose: 'order',
        referenceId: order.id.replace(/-/g, '').slice(0, 24),
        invoiceId: order.id,
        description: lines.map((row) => row.product.name).join(', ').slice(0, 255),
      },
      { transaction: t }
    );
  });

  try {
    const qr = await most.createQr({
      tranAmnt: total,
      tranDesc: (lines[0]?.product?.name || 'PRIME захиалга').slice(0, 255),
      invoiceId: payment.id,
    });
    await payment.update({
      qrCode: qr.qrCode,
      qrLink: qr.qrLink,
      qpayAccountId: qr.qpayAccountId,
    });
  } catch (err) {
    try {
      await cancelPendingOrder(
        await loadOrderBundle(order.id, member.id),
        { skipMostCancel: true }
      );
    } catch (rollbackErr) {
      console.warn('MOST checkout rollback failed', rollbackErr.message);
    }
    throw err;
  }

  const loaded = await loadOrderBundle(order.id, member.id);
  return { order: loaded, payment: loaded.Payment, member };
}

module.exports = {
  paymentMethodLabel,
  serializePayment,
  serializeOrder,
  prepareCartItems,
  createWalletOrder,
  createMostCheckout,
  syncMostPayment,
  confirmMostCallback,
  applyMostNotify,
  refreshMemberPendingOrders,
  refreshPendingPayments,
  cancelPendingOrder,
  loadOrderBundle,
};
