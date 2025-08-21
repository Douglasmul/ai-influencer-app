/**
 * Rate Limiting Middleware
 * Advanced rate limiting with IP-based tracking and custom rules
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const rateLimit = require('express-rate-limit');
const config = require('../../config');
const logger = require('../../utils/logger');
const { RateLimitError } = require('../errorHandler');

/**
 * Create rate limiting middleware with custom configuration
 * @param {Object} options - Rate limit options
 * @returns {Function} Rate limiting middleware
 */
const createRateLimit = (options = {}) => {
  const defaults = {
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
    message: config.rateLimit.message,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      // Use IP address and user ID if available for more granular limiting
      return req.user ? `${req.ip}-${req.user.id}` : req.ip;
    },
    handler: (req, res, next) => {
      logger.warn('Rate limit exceeded', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        path: req.path,
        user: req.user ? req.user.id : null
      });
      
      const error = new RateLimitError(options.message || config.rateLimit.message.error);
      next(error);
    },
    skip: (req) => {
      // Skip rate limiting for health checks in non-production
      if (config.server.env !== 'production' && req.path === '/api/health') {
        return true;
      }
      return false;
    }
  };

  return rateLimit({ ...defaults, ...options });
};

/**
 * General API rate limiting
 */
const generalLimit = createRateLimit();

/**
 * Strict rate limiting for authentication endpoints
 */
const authLimit = createRateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Very strict for auth attempts
  message: {
    error: 'Too many authentication attempts, please try again later.',
    retryAfter: '15 minutes'
  }
});

/**
 * Moderate rate limiting for password reset
 */
const passwordResetLimit = createRateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // 3 attempts per hour
  message: {
    error: 'Too many password reset attempts, please try again later.',
    retryAfter: '1 hour'
  }
});

/**
 * Lenient rate limiting for public read operations
 */
const publicReadLimit = createRateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: config.server.env === 'production' ? 200 : 1000,
  message: {
    error: 'Too many requests, please slow down.',
    retryAfter: '15 minutes'
  }
});

/**
 * Strict rate limiting for write operations
 */
const writeLimit = createRateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: config.server.env === 'production' ? 20 : 100,
  message: {
    error: 'Too many write operations, please try again later.',
    retryAfter: '15 minutes'
  }
});

module.exports = {
  generalLimit,
  authLimit,
  passwordResetLimit,
  publicReadLimit,
  writeLimit,
  createRateLimit
};