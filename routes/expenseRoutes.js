const express = require('express');
const router = express.Router();

const {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getExpenseSummary
} = require('../controllers/expenseController.js');

// @route   GET /api/expenses
// @desc    Get all expenses
router.get('/', getAllExpenses);

// @route   GET /api/expenses/summary
// @desc    Get expense summary and analytics
router.get('/summary', getExpenseSummary);

// @route   GET /api/expenses/:id
// @desc    Get single expense
router.get('/:id', getExpenseById);

// @route   POST /api/expenses
// @desc    Create new expense
router.post('/', createExpense);

// @route   PUT /api/expenses/:id
// @desc    Update expense
router.put('/:id', updateExpense);

// @route   DELETE /api/expenses/:id
// @desc    Delete expense
router.delete('/:id', deleteExpense);

module.exports = router;
