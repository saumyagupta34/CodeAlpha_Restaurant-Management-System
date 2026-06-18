const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const Inventory = require('../models/Inventory');

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('table', 'tableNumber status')
      .populate('items.menuItem', 'name price')
      .populate('placedBy', 'name email');
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Place a new order
// @route   POST /api/orders
// @access  Private
const placeOrder = async (req, res) => {
  try {
    const { table, items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    let totalAmount = 0;
    const orderItems = [];

    // Calculate total bill securely and check stock
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      
      if (!menuItem) {
        return res.status(404).json({ message: `Menu item not found: ${item.menuItem}` });
      }

      // Check and deduct inventory stock
      if (menuItem.ingredients && menuItem.ingredients.length > 0) {
        for (const ingredient of menuItem.ingredients) {
          const inventoryItem = await Inventory.findById(ingredient.inventoryItem);
          if (!inventoryItem) {
            return res.status(404).json({ message: `Inventory item not found for menu item ${menuItem.name}` });
          }
          const requiredAmount = ingredient.quantityUsed * item.quantity;
          if (inventoryItem.quantity < requiredAmount) {
            return res.status(400).json({ message: `Insufficient stock for ${inventoryItem.itemName}` });
          }
          // Deduct stock
          inventoryItem.quantity -= requiredAmount;
          await inventoryItem.save();
        }
      }

      totalAmount += menuItem.price * item.quantity;
      orderItems.push({
        menuItem: menuItem._id,
        quantity: item.quantity
      });
    }

    const order = new Order({
      table,
      items: orderItems,
      totalAmount,
      placedBy: req.user._id
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body; // 'Pending', 'Preparing', 'Completed', 'Cancelled'
    
    if (!['Pending', 'Preparing', 'Completed', 'Cancelled'].includes(status)) {
       return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getOrders,
  placeOrder,
  updateOrderStatus
};
