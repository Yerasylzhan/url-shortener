const { body, param } = require('express-validator');

const urlValidationRules = [
  body('url')
    .trim()
    .notEmpty()
    .withMessage('URL is required')
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Please provide a valid URL starting with http:// or https://'),
];

const shortCodeRules = [
  param('shortCode')
    .trim()
    .notEmpty()
    .withMessage('Short code is required')
    .isAlphanumeric()
    .withMessage('Short code must be alphanumeric')
    .isLength({ min: 6, max: 10 })
    .withMessage('Short code must be 6–10 characters'),
];

const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formatted = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    return res.status(422).json({
      success: false,
      errors: formatted,
    });
  }

  next();
};

module.exports = {
  urlValidationRules,
  shortCodeRules,
  validate,
};
