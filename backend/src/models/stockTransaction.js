const { DataTypes, Model } = require('sequelize');

class StockTransaction extends Model {
  static initModel(sequelize) {
    StockTransaction.init({
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      tx_type: { type: DataTypes.ENUM('receive','move','pick','adjust','ship','return'), allowNull: false },
      ref_table: { type: DataTypes.STRING(64) },
      ref_id: { type: DataTypes.INTEGER },
      product_id: { type: DataTypes.INTEGER, allowNull: false },
      qty_change: { type: DataTypes.DECIMAL(18,4), allowNull: false },
      location_from: { type: DataTypes.INTEGER },
      location_to: { type: DataTypes.INTEGER },
      batch_no: { type: DataTypes.STRING(128) },
      performed_by: { type: DataTypes.INTEGER },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'stock_transactions', tableName: 'stock_transactions' });
    return StockTransaction;
  }
}

module.exports = StockTransaction;
