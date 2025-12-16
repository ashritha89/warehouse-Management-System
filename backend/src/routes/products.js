const express = require('express');
const router = express.Router();
const { createProduct, listProducts } = require('../controllers/productController');
const authRequired = require('../middlewares/authRequired');

router.post('/', authRequired, createProduct);
router.get('/', authRequired, listProducts);

module.exports = router;
