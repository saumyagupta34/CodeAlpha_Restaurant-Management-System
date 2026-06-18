const Order = require('../models/Order');
const Table = require('../models/Table');
const Inventory = require('../models/Inventory');

// @desc    Get dashboard summary
// @route   GET /api/dashboard
// @access  Private
const getDashboardSummary = async (req, res) => {
  try {
    // 1. Total Orders
    const totalOrders = await Order.countDocuments();

    // 2. Today's Sales
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const todaysOrders = await Order.find({
      createdAt: { $gte: startOfDay, $lte: endOfDay },
      status: { $ne: 'Cancelled' } // exclude cancelled orders from sales
    });

    const todaysSales = todaysOrders.reduce((acc, order) => acc + order.totalAmount, 0);

    // 3. Available Tables
    const availableTables = await Table.countDocuments({ status: 'Available' });

    // 4. Low Stock Items
    const lowStockItems = await Inventory.find({
      $expr: { $lte: ["$quantity", "$lowStockThreshold"] }
    });

    res.json({
      totalOrders,
      todaysSales,
      availableTables,
      lowStockItemsCount: lowStockItems.length,
      lowStockItems
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getDashboardSummary
};
