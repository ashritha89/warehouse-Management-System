const { Product } = require('../models');

async function createProduct(req, res) {
  try {
    const { sku, name, description, unit, barcode } = req.body;
    if (!sku || !name) return res.status(400).json({ message: 'sku and name required' });

    const p = await Product.create({ sku, name, description, unit, barcode });
    return res.status(201).json(p);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'server error' });
  }
}

async function listProducts(req, res) {
  const products = await Product.findAll({ limit: 200 });
  return res.json(products);
}

module.exports = { createProduct, listProducts };
