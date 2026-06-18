const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
    unique: true
  },
  quantity: {
    type: Number,
    required: true,
    default: 0
  },
  unit: {
    type: String,
    required: true
  },
  lowStockThreshold: {
    type: Number,
    required: true,
    default: 10
  }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
