const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CompetitionLevel = sequelize.define('CompetitionLevel', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  rank: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'sort_order' },
});

module.exports = CompetitionLevel;
