const { body, param, validationResult } = require('express-validator');
const { CATEGORIES } = require('../models/Expense');

const check = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  res.status(400).json({
    message: 'Validation failed',
    errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
  });
};

const fields = (optional) => {
  const f = (name) => (optional ? body(name).optional() : body(name));
  return [
    f('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }).withMessage('Title must be 100 characters or fewer'),
    f('amount').isFloat({ gt: 0 }).withMessage('Amount must be greater than 0').toFloat(),
    body('category').optional().isIn(CATEGORIES).withMessage(`Category must be one of: ${CATEGORIES.join(', ')}`),
    body('date').optional().isISO8601().withMessage('Date must be a valid date'),
    body('note').optional().isLength({ max: 300 }).withMessage('Note must be 300 characters or fewer'),
  ];
};

exports.validateId = [param('id').isMongoId().withMessage('Invalid expense id'), check];
exports.validateCreate = [...fields(false), check];
exports.validateUpdate = [param('id').isMongoId().withMessage('Invalid expense id'), ...fields(true), check];
