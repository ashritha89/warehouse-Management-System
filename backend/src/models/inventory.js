const { DataTypes, Model } = require('sequelize');

class Inventory extends Model {
  static initModel(sequelize) {
    Inventory.init({
      id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
      product_id: { type: DataTypes.INTEGER, allowNull: false },
      location_id: { type: DataTypes.INTEGER, allowNull: false },
      quantity: { type: DataTypes.DECIMAL(18,4), defaultValue: 0, allowNull: false },
      batch_no: { type: DataTypes.STRING(128) },
      expiry_date: { type: DataTypes.DATE },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, {
      sequelize, modelName: 'inventory', tableName: 'inventory',
      indexes: [{ fields: ['product_id'] }, { fields: ['location_id'] }]
    });
    return Inventory;
  }
}

module.exports = Inventory;
