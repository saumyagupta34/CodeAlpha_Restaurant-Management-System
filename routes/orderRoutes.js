const express = require('express');
const router = express.Router();
const {
  getOrders,
  placeOrder,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getOrders)
  .post(protect, placeOrder);

router.put('/:id/status', protect, updateOrderStatus);

module.exports = router;
