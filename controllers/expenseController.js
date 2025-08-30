const db = require("../models");
const Expense = db.Expense;

// Get all expenses
exports.getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.findAll({
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching expenses",
      error: error.message
    });
  }
};

// Get single expense
exports.getExpenseById = async (req, res) => {
  try {
    const id = req.params.id;
    const expense = await Expense.findByPk(id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found"
      });
    }

    res.status(200).json({
      success: true,
      data: expense
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching expense",
      error: error.message
    });
  }
};

// Create new expense
exports.createExpense = async (req, res) => {
  try {
    const { amount, description, category, date, type } = req.body;

    // Validation
    if (!amount || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Amount, description, and category are required"
      });
    }

    const expense = await Expense.create({
      amount,
      description,
      category,
      date,
      type
    });

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      data: expense
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      const errors = error.errors.map(err => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: "Error creating expense",
      error: error.message
    });
  }
};

// Update expense
exports.updateExpense = async (req, res) => {
  try {
    const id = req.params.id;
    const { amount, description, category, date, type } = req.body;

    const expense = await Expense.findByPk(id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found"
      });
    }

    await expense.update({
      amount: amount || expense.amount,
      description: description || expense.description,
      category: category || expense.category,
      date: date || expense.date,
      type: type || expense.type
    });

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      data: expense
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      const errors = error.errors.map(err => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: "Error updating expense",
      error: error.message
    });
  }
};

// Delete expense
exports.deleteExpense = async (req, res) => {
  try {
    const id = req.params.id;
    const expense = await Expense.findByPk(id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found"
      });
    }

    await expense.destroy();

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
      data: expense
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting expense",
      error: error.message
    });
  }
};

// Get expense summary
exports.getExpenseSummary = async (req, res) => {
  try {
    // Summary by type
    const typeSummary = await Expense.findAll({
      attributes: [
        'type',
        [db.sequelize.fn('SUM', db.sequelize.col('amount')), 'total'],
        [db.sequelize.fn('COUNT', db.sequelize.col('id')), 'count']
      ],
      group: ['type']
    });

    // Category breakdown for expenses only
    const categoryBreakdown = await Expense.findAll({
      attributes: [
        'category',
        [db.sequelize.fn('SUM', db.sequelize.col('amount')), 'total'],
        [db.sequelize.fn('COUNT', db.sequelize.col('id')), 'count']
      ],
      where: {
        type: 'expense'
      },
      group: ['category']
    });

    res.status(200).json({
      success: true,
      data: {
        typeSummary,
        categoryBreakdown
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching summary",
      error: error.message
    });
  }
};
