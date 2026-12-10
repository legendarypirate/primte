require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const http = require('http');
const express = require('express');
const cors = require('cors');
const path = require('path');
const { sequelize } = require('./models');
const { attachRealtime } = require('./realtime');
const { initPushNotifications } = require('./services/pushNotification');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const appRoutes = require('./routes/app');
const uploadRoutes = require('./routes/upload');

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use('/api/most', express.urlencoded({ extended: true }));
app.use('/api/most', require('./routes/mostCallback'));
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/api/health', (_req, res) => res.json({ ok: true, name: 'PRIME API' }));
app.use('/api/auth', authRoutes);
app.use('/api/site', require('./routes/site'));
app.use('/api/admin', adminRoutes);
app.use('/api/admin', require('./routes/site-admin'));
app.use('/api/admin', require('./routes/rbac'));
app.use('/api/admin', require('./routes/admin-scoring'));
app.use('/api/admin/parents', require('./routes/parents-admin'));
app.use('/api/app/parent', require('./routes/parent'));
app.use('/api/app', appRoutes);
app.use('/api/scoring', require('./routes/scoring'));
app.use('/api/upload', uploadRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Серверийн хаяг олдсонгүй.' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Серверийн алдаа' });
});

const port = Number(process.env.PORT || 3151);

async function toVarchar(table, column) {
  try {
    await sequelize.query(
      `ALTER TABLE "${table}" ALTER COLUMN "${column}" TYPE VARCHAR(32) USING "${column}"::text`
    );
  } catch {
    // already varchar or table missing
  }
}

sequelize
  .authenticate()
  .then(async () => {
    try {
      await sequelize.query('ALTER TABLE roles ALTER COLUMN kind TYPE VARCHAR(32) USING kind::text');
    } catch {
      // first boot or already varchar
    }
    await toVarchar('orders', 'status');
    await toVarchar('payments', 'method');
    await toVarchar('payments', 'status');
    try {
      await sequelize.query('ALTER TABLE "payments" ALTER COLUMN "parent_id" DROP NOT NULL');
    } catch {
      // already nullable or table missing
    }
    return sequelize.sync({ alter: true });
  })
  .then(() => require('./services/memberDelete').ensureMemberCascadeFks())
  .then(async () => {
    try {
      await sequelize.query('ALTER TABLE "members" ALTER COLUMN "member_code" DROP NOT NULL');
    } catch {
      // already nullable
    }
    try {
      await sequelize.query('ALTER TABLE "order_items" ALTER COLUMN "product_id" DROP NOT NULL');
    } catch {
      // already nullable
    }
    try {
      await sequelize.query('ALTER TABLE "order_items" DROP CONSTRAINT IF EXISTS "order_items_product_id_fkey"');
      await sequelize.query(
        'ALTER TABLE "order_items" ADD CONSTRAINT "order_items_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON UPDATE CASCADE ON DELETE SET NULL'
      );
    } catch (err) {
      console.warn('Could not update order_items_product_id_fkey:', err.message);
    }
  })
  .then(() => require('./services/productCategoryService').ensureProductCategories())
  .then(() => require('./services/memberUsernameService').backfillMemberUsernames())
  .then(() => require('./services/memberUsernameService').backfillMemberNames())
  .then(() => require('./services/memberActivities').backfillMemberActivities())
  .then(() => require('./services/memberProgression').ensureSystemMemberTypes())
  .then(() => require('./services/memberProgression').ensureStudentDefaults())
  .then(() => require('./services/rbacService').ensureSystemRoles())
  .then(() => require('./domain/competitions').ensureCompetitionLevels())
  .then(() => {
    initPushNotifications();
    const server = http.createServer(app);
    attachRealtime(server);
    server.listen(port, () => {
      console.log(`PRIME API running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed', err);
    process.exit(1);
  });
