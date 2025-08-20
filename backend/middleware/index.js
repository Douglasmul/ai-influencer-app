/**
 * Middleware index file
 * Exports all middleware functions for easy importing
 */

const { errorHandler, notFound, asyncHandler, AppError } = require('./errorHandler');
const { validateBody, validateParams, validateQuery } = require('./validation');

module.exports = {
  errorHandler,
  notFound,
  asyncHandler,
  AppError,
  validateBody,
  validateParams,
  validateQuery
};