const express = require('express');
const router = express.Router();
const authRequired = require('../middlewares/authRequired');
const { createInvoice, listInvoices } = require('../controllers/invoiceController');

router.post('/', authRequired, createInvoice);
router.get('/', authRequired, listInvoices);

module.exports = router;
