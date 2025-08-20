/**
 * Request validation middleware using Joi
 */

const { AppError } = require('./errorHandler');

/**
 * Validates request body against a Joi schema
 * @param {Object} schema - Joi validation schema
 * @returns {Function} Express middleware function
 */
const validateBody = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      const message = error.details[0].message;
      return next(new AppError(message, 400));
    }
    return next();
  };
};

/**
 * Validates request parameters against a Joi schema
 * @param {Object} schema - Joi validation schema
 * @returns {Function} Express middleware function
 */
const validateParams = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.params);
    if (error) {
      const message = error.details[0].message;
      return next(new AppError(message, 400));
    }
    return next();
  };
};

/**
 * Validates request query against a Joi schema
 * @param {Object} schema - Joi validation schema
 * @returns {Function} Express middleware function
 */
const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.query);
    if (error) {
      const message = error.details[0].message;
      return next(new AppError(message, 400));
    }
    return next();
  };
};

module.exports = {
  validateBody,
  validateParams,
  validateQuery
};