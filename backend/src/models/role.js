const { DataTypes, Model } = require('sequelize');

class Role extends Model {
  static initModel(sequelize) {
    Role.init({
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING(64), allowNull: false, unique: true },
      description: { type: DataTypes.STRING(255) },
      created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
    }, { sequelize, modelName: 'roles', tableName: 'roles' });
    return Role;
  }
}

module.exports = Role;
