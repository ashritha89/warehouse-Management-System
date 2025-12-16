const { DataTypes, Model } = require('sequelize');

class Shipment extends Model {
  static initModel(sequelize) {
    Shipment.init({
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      shipment_no: { type: DataTypes.STRING(128), allowNull: false, unique: true },
      customer_id: { type: DataTypes.INTEGER },
      vehicle_id: { type: DataTypes.INTEGER },
      shipped_at: { type: DataTypes.DATE },
      created_by: { type: DataTypes.INTEGER },
      status: { type: DataTypes.ENUM('created','packed','dispatched','delivered','cancelled'), defaultValue: 'created' },
      notes: { type: DataTypes.TEXT },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'shipments', tableName: 'shipments' });
    return Shipment;
  }
}

module.exports = Shipment;
