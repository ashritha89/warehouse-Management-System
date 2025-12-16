const { DataTypes, Model } = require('sequelize');

class PurchaseOrderItem extends Model {
  static initModel(sequelize) {
    PurchaseOrderItem.init({
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      purchase_order_id: { type: DataTypes.INTEGER, allowNull: false },
      product_id: { type: DataTypes.INTEGER, allowNull: false },
      qty_ordered: { type: DataTypes.DECIMAL(18,4), defaultValue: 0 },
      unit_price: { type: DataTypes.DECIMAL(18,4) },
      batch_no: { type: DataTypes.STRING(128) },
      expiry_date: { type: DataTypes.DATE },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'purchase_order_items', tableName: 'purchase_order_items' });
    return PurchaseOrderItem;
  }
}

module.exports = PurchaseOrderItem;
