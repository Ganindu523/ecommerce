'use strict';
const {
  Model,
  DataTypes
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Setting extends Model {
    static associate(models) {
      // define association here
    }
  }
  
  Setting.init({
    // ✅ FIX: Explicitly define the primary key (id) for reliable WHERE clauses
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    key: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true // Recommended for settings tables
    },
    value: DataTypes.TEXT // Use TEXT for flexibility
  }, {
    sequelize,
    modelName: 'Setting',
  });
  return Setting;
};