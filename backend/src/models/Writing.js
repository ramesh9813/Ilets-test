const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Writing = sequelize.define('Writing', {
  question: { type: DataTypes.TEXT, allowNull: false },
  answer: { type: DataTypes.TEXT, allowNull: false },
  score_band: { type: DataTypes.FLOAT },
  detailed_score: { type: DataTypes.JSON },
  fixes: { type: DataTypes.JSON },
});

Writing.belongsTo(User);
User.hasMany(Writing);

module.exports = Writing;
