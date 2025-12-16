const { DataTypes, Model } = require('sequelize');

class ShipmentItem extends Model {
  static initModel(sequelize) {
    ShipmentItem.init({
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      shipment_id: { type: DataTypes.INTEGER, allowNull: false },
      product_id: { type: DataTypes.INTEGER, allowNull: false },
      location_id: { type: DataTypes.INTEGER },
      qty: { type: DataTypes.DECIMAL(18,4), defaultValue: 0 },
      batch_no: { type: DataTypes.STRING(128) },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'shipment_items', tableName: 'shipment_items' });
    return ShipmentItem;
  }
}

module.exports = ShipmentItem;
