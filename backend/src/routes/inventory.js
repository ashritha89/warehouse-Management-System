const express = require('express');
const router = express.Router();
const authRequired = require('../middlewares/authRequired');
const { adjustInventory } = require('../controllers/inventoryController');

router.post('/adjust', authRequired, adjustInventory);

module.exports = router;
