const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Speaking = sequelize.define('Speaking', {
  question: { type: DataTypes.TEXT, allowNull: false },
  audio_path: { type: DataTypes.STRING },
  transcript: { type: DataTypes.TEXT },
  score_band: { type: DataTypes.FLOAT },
  detailed_score: { type: DataTypes.JSON },
  fixes: { type: DataTypes.JSON },
});

Speaking.belongsTo(User);
User.hasMany(Speaking);

module.exports = Speaking;
