const { Invoice, InvoiceItem } = require('../models');

async function createInvoice(req, res) {
  try {
    const userId = req.user?.id;
    const { items } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'items required' });

    // create invoice
    const invoiceNo = `INV-${Date.now()}`;
    const inv = await Invoice.create({ invoice_no: invoiceNo, created_by: userId });

    const itemsToCreate = items.map(it => ({ invoice_id: inv.id, sku: it.sku, product_name: it.productName || it.product_name || '', quantity: it.qty || it.quantity || 0, price: it.price || 0 }));
    if (itemsToCreate.length) await InvoiceItem.bulkCreate(itemsToCreate);

    const created = await Invoice.findOne({ where: { id: inv.id }, include: [InvoiceItem] });
    return res.status(201).json(created);
  } catch (err) {
    console.error('createInvoice error', err);
    return res.status(500).json({ message: 'server error' });
  }
}

async function listInvoices(req, res) {
  try {
    const userId = req.user?.id;
    const invoices = await Invoice.findAll({ where: { created_by: userId }, include: [InvoiceItem], order: [['created_at', 'DESC']] });
    return res.json(invoices);
  } catch (err) {
    console.error('listInvoices error', err);
    return res.status(500).json({ message: 'server error' });
  }
}

module.exports = { createInvoice, listInvoices };
