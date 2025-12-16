const { DataTypes, Model } = require('sequelize');

class Invoice extends Model {
  static initModel(sequelize) {
    Invoice.init({
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      invoice_no: { type: DataTypes.STRING(128), allowNull: false, unique: true },
      created_by: { type: DataTypes.INTEGER },
      status: { type: DataTypes.ENUM('open','shipped','cancelled'), defaultValue: 'open' },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'invoices', tableName: 'invoices' });
    return Invoice;
  }
}

module.exports = Invoice;
