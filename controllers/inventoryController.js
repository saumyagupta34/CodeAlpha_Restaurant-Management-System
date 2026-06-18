const Inventory = require('../models/Inventory');

// @desc    Get all inventory items
// @route   GET /api/inventory
// @access  Private
const getInventory = async (req, res) => {
  try {
    const { lowStock } = req.query;
    
    // Build query: if lowStock is true, filter where quantity is less than or equal to lowStockThreshold
    let query = {};
    if (lowStock === 'true') {
       query = { $expr: { $lte: ["$quantity", "$lowStockThreshold"] } };
    }

    const inventory = await Inventory.find(query);
    res.json(inventory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add a new inventory item
// @route   POST /api/inventory
// @access  Private/Admin
const addInventoryItem = async (req, res) => {
  try {
    const { itemName, quantity, unit, lowStockThreshold } = req.body;

    const itemExists = await Inventory.findOne({ itemName });
    if (itemExists) {
      return res.status(400).json({ message: 'Inventory item already exists' });
    }

    const item = new Inventory({
      itemName,
      quantity,
      unit,
      lowStockThreshold
    });

    const createdItem = await item.save();
    res.status(201).json(createdItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update stock quantity
// @route   PUT /api/inventory/:id
// @access  Private/Admin
const updateStock = async (req, res) => {
  try {
    const { quantity, unit, lowStockThreshold } = req.body;
    const item = await Inventory.findById(req.params.id);

    if (item) {
      item.quantity = quantity !== undefined ? quantity : item.quantity;
      item.unit = unit || item.unit;
      item.lowStockThreshold = lowStockThreshold !== undefined ? lowStockThreshold : item.lowStockThreshold;

      const updatedItem = await item.save();
      res.json(updatedItem);
    } else {
      res.status(404).json({ message: 'Inventory item not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getInventory,
  addInventoryItem,
  updateStock
};
