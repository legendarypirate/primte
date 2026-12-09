const sequelize = require('../config/database');
const Admin = require('./admin');
const Role = require('./role');
const Parent = require('./parent');
const Member = require('./member');
const MemberType = require('./memberType');
const DevelopmentActivity = require('./developmentActivity');
const MemberDevelopmentActivity = require('./memberDevelopmentActivity');
const MatchType = require('./matchType');
const Division = require('./division');
const PersonCategory = require('./personCategory');
const CompetitionLevel = require('./competitionLevel');

const Product = require('./product');
const ProductCategory = require('./productCategory');
const Competition = require('./competition');
const Training = require('./training');
const Notice = require('./notice');
const Transaction = require('./transaction');
const Order = require('./order');
const OrderItem = require('./orderItem');
const Registration = require('./registration');
const Attendance = require('./attendance');
const MemberProgress = require('./memberProgress');
const MemberPointEvent = require('./memberPointEvent');
const Payment = require('./payment');
const Setting = require('./setting');
const SitePage = require('./sitePage');
const SiteLayout = require('./siteLayout');

const ScoringProfile = require('./scoringProfile');
const Match = require('./match');
const MatchDivision = require('./matchDivision');
const MatchCategory = require('./matchCategory');
const Squad = require('./squad');
const Stage = require('./stage');
const Competitor = require('./competitor');
const Score = require('./score');
const StageResult = require('./stageResult');
const MatchResult = require('./matchResult');
const ScoreRevision = require('./scoreRevision');
const AuditLog = require('./auditLog');
const SyncOperation = require('./syncOperation');
const Official = require('./official');
const Judge = require('./judge');

Admin.belongsTo(Role, { foreignKey: 'roleId' });
Role.hasMany(Admin, { foreignKey: 'roleId' });

Parent.hasMany(Member, { foreignKey: 'parentAccountId', as: 'children' });
Member.belongsTo(Parent, { foreignKey: 'parentAccountId', as: 'parentAccount' });
Parent.belongsTo(Member, { foreignKey: 'memberId', as: 'linkedMember', onDelete: 'SET NULL' });
Member.hasOne(Parent, { foreignKey: 'memberId', as: 'parentProfile', onDelete: 'SET NULL' });

Member.belongsTo(MemberType, { foreignKey: 'memberTypeId' });
MemberType.hasMany(Member, { foreignKey: 'memberTypeId' });
Member.belongsTo(DevelopmentActivity, { foreignKey: 'developmentActivityId' });
DevelopmentActivity.hasMany(Member, { foreignKey: 'developmentActivityId' });
Member.belongsToMany(DevelopmentActivity, {
  through: MemberDevelopmentActivity,
  foreignKey: 'memberId',
  otherKey: 'developmentActivityId',
  as: 'developmentActivities',
});
DevelopmentActivity.belongsToMany(Member, {
  through: MemberDevelopmentActivity,
  foreignKey: 'developmentActivityId',
  otherKey: 'memberId',
  as: 'members',
});
Member.belongsTo(Member, { as: 'parent', foreignKey: 'parentId' });
Member.hasMany(Member, { as: 'legacyChildren', foreignKey: 'parentId' });

ProductCategory.belongsTo(ProductCategory, { as: 'parent', foreignKey: 'parentId' });
ProductCategory.hasMany(ProductCategory, { as: 'children', foreignKey: 'parentId' });

Member.hasMany(Transaction, { foreignKey: 'memberId' });
Transaction.belongsTo(Member, { foreignKey: 'memberId' });

Member.hasMany(Order, { foreignKey: 'memberId' });
Order.belongsTo(Member, { foreignKey: 'memberId' });

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', onDelete: 'SET NULL', onUpdate: 'CASCADE' });
Product.hasMany(OrderItem, { foreignKey: 'productId', onDelete: 'SET NULL' });

Member.belongsToMany(Competition, { through: Registration, foreignKey: 'memberId' });
Competition.belongsToMany(Member, { through: Registration, foreignKey: 'competitionId' });
Registration.belongsTo(Member, { foreignKey: 'memberId' });
Registration.belongsTo(Competition, { foreignKey: 'competitionId' });
Registration.belongsTo(Division, { foreignKey: 'divisionId' });

Competition.belongsTo(MatchType, { foreignKey: 'matchTypeId' });
Competition.belongsTo(CompetitionLevel, { foreignKey: 'competitionLevelId', onDelete: 'SET NULL' });
CompetitionLevel.hasMany(Competition, { foreignKey: 'competitionLevelId' });
Competition.hasOne(Match, { foreignKey: 'competitionId' });
Match.belongsTo(Competition, { foreignKey: 'competitionId' });

Member.hasMany(Attendance, { foreignKey: 'memberId' });
Attendance.belongsTo(Member, { foreignKey: 'memberId' });

Member.hasOne(MemberProgress, { foreignKey: 'memberId', as: 'progress' });
MemberProgress.belongsTo(Member, { foreignKey: 'memberId' });

Member.hasMany(MemberPointEvent, { foreignKey: 'memberId' });
MemberPointEvent.belongsTo(Member, { foreignKey: 'memberId' });

Parent.hasMany(Payment, { foreignKey: 'parentId' });
Payment.belongsTo(Parent, { foreignKey: 'parentId' });
Payment.belongsTo(Member, { foreignKey: 'memberId' });
Member.hasMany(Payment, { foreignKey: 'memberId' });
Order.hasOne(Payment, { foreignKey: 'orderId' });
Payment.belongsTo(Order, { foreignKey: 'orderId' });

Match.belongsTo(ScoringProfile, { foreignKey: 'scoringProfileId', targetKey: 'id' });
Match.hasMany(MatchDivision, { foreignKey: 'matchId' });
Match.hasMany(MatchCategory, { foreignKey: 'matchId' });
Match.hasMany(Squad, { foreignKey: 'matchId' });
Match.hasMany(Stage, { foreignKey: 'matchId' });
Match.hasMany(Competitor, { foreignKey: 'matchId' });
Match.hasMany(Score, { foreignKey: 'matchId' });
Match.hasMany(StageResult, { foreignKey: 'matchId' });
Match.hasMany(MatchResult, { foreignKey: 'matchId' });

MatchDivision.belongsTo(Match, { foreignKey: 'matchId' });
MatchCategory.belongsTo(Match, { foreignKey: 'matchId' });
Squad.belongsTo(Match, { foreignKey: 'matchId' });
Stage.belongsTo(Match, { foreignKey: 'matchId' });

Competitor.belongsTo(Match, { foreignKey: 'matchId' });
Competitor.belongsTo(Registration, { foreignKey: 'registrationId' });
Competitor.belongsTo(Member, { foreignKey: 'memberId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Member.hasMany(Competitor, { foreignKey: 'memberId', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Competitor.belongsTo(Squad, { foreignKey: 'squadId' });
Competitor.belongsTo(MatchDivision, { foreignKey: 'matchDivisionId' });
Competitor.belongsTo(MatchCategory, { foreignKey: 'categoryId' });
Squad.hasMany(Competitor, { foreignKey: 'squadId' });

Score.belongsTo(Match, { foreignKey: 'matchId' });
Score.belongsTo(Stage, { foreignKey: 'stageId' });
Score.belongsTo(Competitor, { foreignKey: 'competitorId', onDelete: 'CASCADE' });
Score.hasMany(ScoreRevision, { foreignKey: 'scoreId', onDelete: 'CASCADE' });

StageResult.belongsTo(Match, { foreignKey: 'matchId' });
StageResult.belongsTo(Stage, { foreignKey: 'stageId' });
StageResult.belongsTo(Competitor, { foreignKey: 'competitorId', onDelete: 'CASCADE' });

MatchResult.belongsTo(Match, { foreignKey: 'matchId' });
MatchResult.belongsTo(Competitor, { foreignKey: 'competitorId', onDelete: 'CASCADE' });

ScoreRevision.belongsTo(Score, { foreignKey: 'scoreId', onDelete: 'CASCADE' });

Official.belongsTo(Admin, { foreignKey: 'adminId' });
Admin.hasOne(Official, { foreignKey: 'adminId' });

Judge.belongsTo(Competition, { foreignKey: 'competitionId' });
Competition.hasMany(Judge, { foreignKey: 'competitionId' });
Judge.belongsTo(Member, { foreignKey: 'memberId' });
Member.hasMany(Judge, { foreignKey: 'memberId' });

module.exports = {
  sequelize,
  Admin,
  Role,
  Parent,
  Member,
  MemberType,
  DevelopmentActivity,
  MemberDevelopmentActivity,
  MatchType,
  Division,
  PersonCategory,
  CompetitionLevel,
  Product,
  ProductCategory,
  Competition,
  Training,
  Notice,
  Transaction,
  Order,
  OrderItem,
  Registration,
  Attendance,
  MemberProgress,
  MemberPointEvent,
  Payment,
  Setting,
  SitePage,
  SiteLayout,
  ScoringProfile,
  Match,
  MatchDivision,
  MatchCategory,
  Squad,
  Stage,
  Competitor,
  Score,
  StageResult,
  MatchResult,
  ScoreRevision,
  AuditLog,
  SyncOperation,
  Official,
  Judge,
};
