const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Listening = sequelize.define('Listening', {
  audio_source: { type: DataTypes.STRING, allowNull: false },
  questions: { type: DataTypes.JSON, allowNull: false },
  answers: { type: DataTypes.JSON, allowNull: false },
  score_band: { type: DataTypes.FLOAT },
  detailed_score: { type: DataTypes.JSON },
});

Listening.belongsTo(User);
User.hasMany(Listening);

module.exports = Listening;
