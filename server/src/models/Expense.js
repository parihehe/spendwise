const { Schema, model } = require('mongoose');

const CATEGORIES = ['Food', 'Transport', 'Rent', 'Shopping', 'Bills', 'Health', 'Other'];

const expenseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    amount: { type: Number, required: true, min: 0.01 },
    category: { type: String, enum: CATEGORIES, default: 'Other' },
    date: { type: Date, default: Date.now },
    note: { type: String, trim: true, maxlength: 300 },
  },
  { timestamps: true }
);

const Expense = model('Expense', expenseSchema);
Expense.CATEGORIES = CATEGORIES;
module.exports = Expense;
