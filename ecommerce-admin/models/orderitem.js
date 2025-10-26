'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OrderItem extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      OrderItem.belongsTo(models.Order, { foreignKey: 'orderId' });
      OrderItem.belongsTo(models.Product, { foreignKey: 'productId' });
    }
  }
  OrderItem.init({
    quantity: DataTypes.INTEGER,
    price: DataTypes.FLOAT,
    // --- ADD THESE TWO LINES ---
    orderId: DataTypes.INTEGER,
    productId: DataTypes.INTEGER
    // --- END OF ADDED LINES ---
  }, {
    sequelize,
    modelName: 'OrderItem',
  });
  return OrderItem;
};