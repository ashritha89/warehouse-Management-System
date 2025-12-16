const { DataTypes, Model } = require('sequelize');

class Location extends Model {
  static initModel(sequelize) {
    Location.init({
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      code: { type: DataTypes.STRING(64), allowNull: false, unique: true },
      name: { type: DataTypes.STRING(255) },
      type: { type: DataTypes.STRING(50) },
      capacity: { type: DataTypes.INTEGER },
      notes: { type: DataTypes.TEXT },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'locations', tableName: 'locations' });
    return Location;
  }
}

module.exports = Location;
