const { DataTypes, Model } = require('sequelize');

class InvoiceItem extends Model {
  static initModel(sequelize) {
    InvoiceItem.init({
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      invoice_id: { type: DataTypes.INTEGER, allowNull: false },
      sku: { type: DataTypes.STRING(128) },
      product_name: { type: DataTypes.STRING(255) },
      quantity: { type: DataTypes.INTEGER, defaultValue: 0 },
      price: { type: DataTypes.FLOAT, defaultValue: 0 },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'invoice_items', tableName: 'invoice_items' });
    return InvoiceItem;
  }
}

module.exports = InvoiceItem;
