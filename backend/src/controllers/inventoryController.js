const { sequelize, Inventory, StockTransaction } = require('../models');
const { Op } = require('sequelize');

/**
 * Adjust inventory (generic endpoint).
 * body: { product_id, location_id, qty_change (positive or negative), batch_no, tx_type }
 */
async function adjustInventory(req, res) {
  const t = await sequelize.transaction();
  try {
    const { product_id, location_id, qty_change, batch_no = null, tx_type = 'adjust' } = req.body;
    if (!product_id || !location_id || !qty_change) {
      await t.rollback();
      return res.status(400).json({ message: 'product_id, location_id, qty_change required' });
    }

    // insert transaction log
    await StockTransaction.create({
      tx_type,
      ref_table: null,
      ref_id: null,
      product_id,
      qty_change,
      location_from: tx_type === 'move' ? req.body.location_from : null,
      location_to: location_id,
      batch_no,
      performed_by: req.user ? req.user.id : null
    }, { transaction: t });

    // upsert inventory row: find existing
    const where = { product_id, location_id, batch_no };
    let row = await Inventory.findOne({ where, transaction: t, lock: t.LOCK.UPDATE });

    if (row) {
      // update
      row.quantity = Number(row.quantity) + Number(qty_change);
      if (row.quantity < 0) row.quantity = 0; // prevent negative - change as per your rules
      await row.save({ transaction: t });
    } else {
      // create (if qty_change negative we still create with 0)
      await Inventory.create({
        product_id, location_id, batch_no, quantity: Math.max(0, qty_change)
      }, { transaction: t });
    }

    await t.commit();
    return res.json({ message: 'inventory adjusted' });
  } catch (err) {
    console.error(err);
    await t.rollback();
    return res.status(500).json({ message: 'server error' });
  }
}

module.exports = { adjustInventory };
