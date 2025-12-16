require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sequelize, Role, User, Product, Location, Inventory } = require('./models');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const inventoryRoutes = require('./routes/inventory');
const invoiceRoutes = require('./routes/invoices');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/invoices', invoiceRoutes);

app.get('/', (req, res) => res.json({ ok: true, message: 'WMS2 backend running' }));

const PORT = process.env.PORT || 5000;

async function init() {
  try {
    // connect
    await sequelize.authenticate();
    console.log('DB connected.');

    // sync models (safe for dev). In production use migrations
    await sequelize.sync({ alter: true }); // alter:true updates tables to match model; for production use migrations
    console.log('Models synced.');

    // seed default roles and admin if not exists
    const adminRole = await Role.findOne({ where: { name: 'admin' } });
    if (!adminRole) {
      await Role.bulkCreate([{ name: 'admin', description: 'Full access' }, { name: 'operator' }, { name: 'viewer' }]);
      console.log('Seeded roles.');
    }

    // seed sample products and locations if none exist
    const prodCount = await Product.count();
    if (prodCount === 0) {
      const sampleProducts = [
        { sku: 'SKU-RED-001', name: 'Red Widget', unit: 'pcs', description: 'Red colored widget' },
        { sku: 'SKU-BLU-002', name: 'Blue Widget', unit: 'pcs', description: 'Blue colored widget' },
        { sku: 'SKU-GRN-003', name: 'Green Widget', unit: 'pcs', description: 'Green colored widget' }
      ];
      await Product.bulkCreate(sampleProducts);
      console.log('Seeded sample products.');
    }

    const locCount = await Location.count();
    if (locCount === 0) {
      const sampleLocations = [
        { code: 'LOC-A1', name: 'Shelf A1', type: 'shelf' },
        { code: 'LOC-B1', name: 'Shelf B1', type: 'shelf' }
      ];
      await Location.bulkCreate(sampleLocations);
      console.log('Seeded sample locations.');
    }

    // seed inventory for products x locations if empty
    const invCount = await Inventory.count();
    if (invCount === 0) {
      // fetch first products and locations
      const products = await Product.findAll({ limit: 3 });
      const locations = await Location.findAll({ limit: 2 });
      const sampleInventory = [];
      products.forEach((p, pi) => {
        locations.forEach((l, li) => {
          sampleInventory.push({ product_id: p.id, location_id: l.id, quantity: (10 + pi * 5 + li * 2), batch_no: `BATCH-${p.id}-${l.id}`, created_at: new Date(), updated_at: new Date() });
        });
      });
      if (sampleInventory.length) {
        await Inventory.bulkCreate(sampleInventory);
        console.log('Seeded sample inventory.');
      }
    }

    // start server
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  } catch (err) {
    console.error('Init error:', err);
    process.exit(1);
  }
}

init();
