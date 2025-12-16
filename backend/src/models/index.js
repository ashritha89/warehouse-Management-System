const sequelize = require('../config/db');
const Role = require('./role');
const User = require('./user');
const Product = require('./product');
const Location = require('./location');
const Vehicle = require('./vehicle');
const Inventory = require('./inventory');
const PurchaseOrder = require('./purchaseOrder');
const PurchaseOrderItem = require('./purchaseOrderItem');
const Shipment = require('./shipment');
const ShipmentItem = require('./shipmentItem');
const Invoice = require('./invoice');
const InvoiceItem = require('./invoiceItem');
const StockTransaction = require('./stockTransaction');

// initialize models with sequelize instance
Role.initModel(sequelize);
User.initModel(sequelize);
Product.initModel(sequelize);
Location.initModel(sequelize);
Vehicle.initModel(sequelize);
Inventory.initModel(sequelize);
PurchaseOrder.initModel(sequelize);
PurchaseOrderItem.initModel(sequelize);
Shipment.initModel(sequelize);
ShipmentItem.initModel(sequelize);
StockTransaction.initModel(sequelize);
Invoice.initModel(sequelize);
InvoiceItem.initModel(sequelize);

// Associations
Role.hasMany(User, { foreignKey: 'role_id' });
User.belongsTo(Role, { foreignKey: 'role_id' });

Product.hasMany(Inventory, { foreignKey: 'product_id' });
Inventory.belongsTo(Product, { foreignKey: 'product_id' });

Location.hasMany(Inventory, { foreignKey: 'location_id' });
Inventory.belongsTo(Location, { foreignKey: 'location_id' });

PurchaseOrder.hasMany(PurchaseOrderItem, { foreignKey: 'purchase_order_id' });
PurchaseOrderItem.belongsTo(PurchaseOrder, { foreignKey: 'purchase_order_id' });
Product.hasMany(PurchaseOrderItem, { foreignKey: 'product_id' });

Shipment.hasMany(ShipmentItem, { foreignKey: 'shipment_id' });
ShipmentItem.belongsTo(Shipment, { foreignKey: 'shipment_id' });
Product.hasMany(ShipmentItem, { foreignKey: 'product_id' });

Invoice.hasMany(InvoiceItem, { foreignKey: 'invoice_id' });
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoice_id' });
Product.hasMany(InvoiceItem, { foreignKey: 'product_id' });

module.exports = {
  sequelize,
  Role, User, Product, Location, Vehicle, Inventory,
  PurchaseOrder, PurchaseOrderItem, Shipment, ShipmentItem, StockTransaction, Invoice, InvoiceItem
};
