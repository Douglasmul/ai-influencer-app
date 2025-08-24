/**
 * Centralized error handling middleware
 * Handles all errors and sends appropriate responses
 * Enhanced with custom error classes and advanced logging
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const config = require('../config');
const logger = require('../utils/logger');

/**
 * Base Custom Error class for application-specific errors
 */
class AppError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    
    // Capture stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Validation Error class
 */
class ValidationError extends AppError {
  constructor(message, field = null) {
    super(message, 400);
    this.type = 'validation';
    this.field = field;
  }
}

/**
 * Authentication Error class
 */
class AuthenticationError extends AppError {
  constructor(message = 'Authentication failed') {
    super(message, 401);
    this.type = 'authentication';
  }
}

/**
 * Authorization Error class
 */
class AuthorizationError extends AppError {
  constructor(message = 'Access denied') {
    super(message, 403);
    this.type = 'authorization';
  }
}

/**
 * Not Found Error class
 */
class NotFoundError extends AppError {
  constructor(resource = 'Resource') {
    super(`${resource} not found`, 404);
    this.type = 'not_found';
  }
}

/**
 * Conflict Error class
 */
class ConflictError extends AppError {
  constructor(message = 'Resource conflict') {
    super(message, 409);
    this.type = 'conflict';
  }
}

/**
 * Rate Limit Error class
 */
class RateLimitError extends AppError {
  constructor(message = 'Too many requests') {
    super(message, 429);
    this.type = 'rate_limit';
  }
}

/**
 * Database Error class
 */
class DatabaseError extends AppError {
  constructor(message = 'Database operation failed') {
    super(message, 500);
    this.type = 'database';
  }
}

/**
 * External API Error class
 */
class ExternalAPIError extends AppError {
  constructor(service, message = 'External service unavailable') {
    super(`${service}: ${message}`, 502);
    this.type = 'external_api';
    this.service = service;
  }
}

/**
 * Convert operational errors to AppError instances
 * @param {Error} err - Original error
 * @returns {AppError} Converted error
 */
const convertToAppError = (err) => {
  let error = { ...err };
  error.message = err.message;

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    return new ValidationError('Invalid ID format', err.path);
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return new ConflictError(`${field} already exists`);
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return new ValidationError(messages.join('. '));
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return new AuthenticationError('Invalid token');
  }

  if (err.name === 'TokenExpiredError') {
    return new AuthenticationError('Token expired');
  }

  // Multer file upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return new ValidationError('File too large');
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return new ValidationError('Unexpected file field');
  }

  // SyntaxError for malformed JSON
  if (err.type === 'entity.parse.failed') {
    return new ValidationError('Invalid JSON format');
  }

  // If it's already an AppError, return as is
  if (err instanceof AppError) {
    return err;
  }

  // Default to 500 server error
  return new AppError(
    config.server.env === 'production' ? 'Something went wrong' : err.message,
    500,
    false
  );
};

/**
 * Global error handling middleware
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const errorHandler = (err, req, res, _next) => {
  const error = convertToAppError(err);

  // Log error with context
  logger.logError(error, req, {
    type: error.type || 'unknown',
    statusCode: error.statusCode,
    isOperational: error.isOperational
  });

  // Prepare error response
  const errorResponse = {
    success: false,
    error: {
      message: error.message,
      type: error.type || 'server_error',
      ...(error.field && { field: error.field })
    },
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
    method: req.method
  };

  // Add stack trace in development
  if (config.server.env === 'development') {
    errorResponse.error.stack = error.stack;
  }

  // Add request ID if available
  if (req.id) {
    errorResponse.requestId = req.id;
  }

  res.status(error.statusCode).json(errorResponse);
};

/**
 * Middleware to handle 404 errors
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const notFound = (req, res, next) => {
  const error = new NotFoundError(`Route ${req.originalUrl}`);
  next(error);
};

/**
 * Async handler wrapper to catch async errors
 * @param {Function} fn - Async function to wrap
 * @returns {Function} Express middleware function
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Validation middleware factory
 * @param {Object} schema - Joi schema object
 * @param {string} source - Source of data (body, params, query)
 * @returns {Function} Express middleware function
 */
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const message = error.details.map(detail => detail.message).join('. ');
      return next(new ValidationError(message));
    }

    return next();
  };
};

module.exports = {
  // Error classes
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  DatabaseError,
  ExternalAPIError,
  
  // Middleware functions
  errorHandler,
  notFound,
  asyncHandler,
  validate
};