const express = require('express');
const router = express.Router();
const {
  getTables,
  addTable,
  reserveTable,
  cancelReservation,
  updateTableStatus
} = require('../controllers/tableController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getTables)
  .post(protect, admin, addTable);

router.put('/:id/reserve', protect, reserveTable);
router.put('/:id/cancel', protect, cancelReservation);
router.put('/:id/status', protect, updateTableStatus);

module.exports = router;
