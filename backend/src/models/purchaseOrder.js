const { DataTypes, Model } = require('sequelize');

class PurchaseOrder extends Model {
  static initModel(sequelize) {
    PurchaseOrder.init({
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      po_no: { type: DataTypes.STRING(128), allowNull: false, unique: true },
      supplier_id: { type: DataTypes.INTEGER },
      order_date: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
      expected_date: { type: DataTypes.DATEONLY },
      status: { type: DataTypes.ENUM('open','part_received','received','cancelled'), defaultValue: 'open' },
      created_by: { type: DataTypes.INTEGER },
      notes: { type: DataTypes.TEXT },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'purchase_orders', tableName: 'purchase_orders' });
    return PurchaseOrder;
  }
}

module.exports = PurchaseOrder;
