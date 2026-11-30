const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PersonCategory = sequelize.define('PersonCategory', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  code: { type: DataTypes.STRING, allowNull: false, unique: true },
  name: { type: DataTypes.STRING, allowNull: false },
  comment: { type: DataTypes.TEXT },
  gender: { type: DataTypes.STRING },
  ageRule: { type: DataTypes.STRING, field: 'age_rule' },
  ageLimit: { type: DataTypes.INTEGER, field: 'age_limit' },
  electCode: { type: DataTypes.STRING, field: 'elect_code' },
  fallbackCode: { type: DataTypes.STRING, field: 'fallback_code' },
  isSystem: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_system' },
  sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'sort_order' },
}, {
  tableName: 'person_categories',
});

module.exports = PersonCategory;
