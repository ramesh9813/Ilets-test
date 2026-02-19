const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Reading = sequelize.define('Reading', {
  passage: { type: DataTypes.TEXT, allowNull: false },
  questions: { type: DataTypes.JSON, allowNull: false },
  answers: { type: DataTypes.JSON, allowNull: false },
  score_band: { type: DataTypes.FLOAT },
  detailed_score: { type: DataTypes.JSON },
});

Reading.belongsTo(User);
User.hasMany(Reading);

module.exports = Reading;
