const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define('Payment', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  parentId: { type: DataTypes.UUID, allowNull: true, field: 'parent_id' },
  memberId: { type: DataTypes.UUID, allowNull: false, field: 'member_id' },
  orderId: { type: DataTypes.UUID, allowNull: true, field: 'order_id' },
  amount: { type: DataTypes.INTEGER, allowNull: false },
  method: { type: DataTypes.STRING(32), defaultValue: 'qpay' },
  status: { type: DataTypes.STRING(32), defaultValue: 'pending' },
  purpose: { type: DataTypes.STRING(32), defaultValue: 'wallet_topup' },
  referenceId: { type: DataTypes.STRING, field: 'reference_id' },
  invoiceId: { type: DataTypes.STRING, field: 'invoice_id' },
  description: { type: DataTypes.STRING },
  qrCode: { type: DataTypes.TEXT, field: 'qr_code' },
  qrLink: { type: DataTypes.TEXT, field: 'qr_link' },
  qpayAccountId: { type: DataTypes.STRING, field: 'qpay_account_id' },
  providerPaymentId: { type: DataTypes.STRING, field: 'provider_payment_id' },
  paidAt: { type: DataTypes.DATE, field: 'paid_at' },
});

module.exports = Payment;
