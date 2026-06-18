const Table = require('../models/Table');

// @desc    Get all tables
// @route   GET /api/tables
// @access  Private
const getTables = async (req, res) => {
  try {
    const tables = await Table.find({});
    res.json(tables);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add a new table
// @route   POST /api/tables
// @access  Private/Admin
const addTable = async (req, res) => {
  try {
    const { tableNumber, capacity } = req.body;

    const tableExists = await Table.findOne({ tableNumber });
    if (tableExists) {
      return res.status(400).json({ message: 'Table already exists' });
    }

    const table = new Table({
      tableNumber,
      capacity
    });

    const createdTable = await table.save();
    res.status(201).json(createdTable);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Reserve a table
// @route   PUT /api/tables/:id/reserve
// @access  Private
const reserveTable = async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);

    if (table) {
      if (table.status !== 'Available') {
        return res.status(400).json({ message: 'Table is not available for reservation' });
      }
      table.status = 'Reserved';
      const updatedTable = await table.save();
      res.json(updatedTable);
    } else {
      res.status(404).json({ message: 'Table not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Cancel a reservation
// @route   PUT /api/tables/:id/cancel
// @access  Private
const cancelReservation = async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);

    if (table) {
      if (table.status !== 'Reserved') {
        return res.status(400).json({ message: 'Table is not currently reserved' });
      }
      table.status = 'Available';
      const updatedTable = await table.save();
      res.json(updatedTable);
    } else {
      res.status(404).json({ message: 'Table not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update table status manually
// @route   PUT /api/tables/:id/status
// @access  Private
const updateTableStatus = async (req, res) => {
  try {
    const { status } = req.body; // status should be 'Available', 'Reserved', or 'Occupied'
    
    // Validate status
    if (!['Available', 'Reserved', 'Occupied'].includes(status)) {
       return res.status(400).json({ message: 'Invalid status' });
    }

    const table = await Table.findById(req.params.id);

    if (table) {
      table.status = status;
      const updatedTable = await table.save();
      res.json(updatedTable);
    } else {
      res.status(404).json({ message: 'Table not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getTables,
  addTable,
  reserveTable,
  cancelReservation,
  updateTableStatus
};
