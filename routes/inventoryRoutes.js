const express = require('express');
const router = express.Router();
const {
  getInventory,
  addInventoryItem,
  updateStock
} = require('../controllers/inventoryController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getInventory)
  .post(protect, admin, addInventoryItem);

router.route('/:id')
  .put(protect, admin, updateStock);

module.exports = router;
