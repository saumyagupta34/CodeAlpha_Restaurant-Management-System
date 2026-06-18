const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  ingredients: [
    {
      inventoryItem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Inventory'
      },
      quantityUsed: {
        type: Number,
        required: true
      }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);
