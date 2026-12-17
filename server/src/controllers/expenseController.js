const Expense = require('../models/Expense');

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

exports.list = asyncHandler(async (req, res) => {
  const { category, from, to } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }
  res.json(await Expense.find(filter).sort({ date: -1, createdAt: -1 }));
});

exports.summary = asyncHandler(async (req, res) => {
  const byCategory = await Expense.aggregate([
    { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);
  const total = byCategory.reduce((s, c) => s + c.total, 0);
  res.json({
    total: Math.round(total * 100) / 100,
    byCategory: byCategory.map((c) => ({ category: c._id, total: Math.round(c.total * 100) / 100, count: c.count })),
  });
});

exports.getOne = asyncHandler(async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json(expense);
});

exports.create = asyncHandler(async (req, res) => {
  const { title, amount, category, date, note } = req.body;
  res.status(201).json(await Expense.create({ title, amount, category, date, note }));
});

exports.update = asyncHandler(async (req, res) => {
  const { title, amount, category, date, note } = req.body;
  const expense = await Expense.findByIdAndUpdate(
    req.params.id,
    { title, amount, category, date, note },
    { new: true, runValidators: true, omitUndefined: true }
  );
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json(expense);
});

exports.remove = asyncHandler(async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.status(204).end();
});
