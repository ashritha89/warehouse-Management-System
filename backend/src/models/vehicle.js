const { DataTypes, Model } = require('sequelize');

class Vehicle extends Model {
  static initModel(sequelize) {
    Vehicle.init({
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      vehicle_no: { type: DataTypes.STRING(100), allowNull: false, unique: true },
      vehicle_name: { type: DataTypes.STRING(255) },
      driver_name: { type: DataTypes.STRING(255) },
      driver_phone: { type: DataTypes.STRING(50) },
      notes: { type: DataTypes.TEXT },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'vehicles', tableName: 'vehicles' });
    return Vehicle;
  }
}

module.exports = Vehicle;
