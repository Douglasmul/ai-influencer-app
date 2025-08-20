/**
 * Utility Functions
 * Common helper functions used across the application
 */

/**
 * Formats API response in a consistent structure
 * @param {boolean} success - Whether the operation was successful
 * @param {string} message - Response message
 * @param {*} data - Response data
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Formatted response object
 */
const formatResponse = (success, message, data = null, statusCode = 200) => {
  const response = {
    success,
    message,
    statusCode
  };

  if (data !== null) {
    response.data = data;
  }

  return response;
};

/**
 * Generates a random ID (placeholder for proper UUID implementation)
 * @returns {string} Random ID string
 */
const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email format
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitizes string input by removing HTML tags and trimming
 * @param {string} input - String to sanitize
 * @returns {string} Sanitized string
 */
const sanitizeInput = (input) => {
  if (typeof input !== 'string') {
    return input;
  }
  
  return input
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .trim(); // Remove leading/trailing whitespace
};

/**
 * Converts string to slug format (lowercase, hyphens instead of spaces)
 * @param {string} text - Text to convert to slug
 * @returns {string} Slug format string
 */
const createSlug = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

/**
 * Calculates pagination info
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @param {number} total - Total number of items
 * @returns {Object} Pagination information
 */
const calculatePagination = (page = 1, limit = 10, total = 0) => {
  const currentPage = Math.max(1, parseInt(page, 10));
  const itemsPerPage = Math.max(1, Math.min(100, parseInt(limit, 10))); // Max 100 items per page
  const totalPages = Math.ceil(total / itemsPerPage);
  const skip = (currentPage - 1) * itemsPerPage;

  return {
    currentPage,
    itemsPerPage,
    totalPages,
    totalItems: total,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
    skip
  };
};

/**
 * Delays execution for specified milliseconds
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Promise that resolves after delay
 */
const delay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Picks specific properties from an object
 * @param {Object} obj - Source object
 * @param {Array} fields - Array of field names to pick
 * @returns {Object} Object with only specified fields
 */
const pick = (obj, fields) => {
  const result = {};
  fields.forEach(field => {
    if (Object.prototype.hasOwnProperty.call(obj, field)) {
      result[field] = obj[field];
    }
  });
  return result;
};

/**
 * Omits specific properties from an object
 * @param {Object} obj - Source object
 * @param {Array} fields - Array of field names to omit
 * @returns {Object} Object without specified fields
 */
const omit = (obj, fields) => {
  const result = { ...obj };
  fields.forEach(field => {
    delete result[field];
  });
  return result;
};

module.exports = {
  formatResponse,
  generateId,
  isValidEmail,
  sanitizeInput,
  createSlug,
  calculatePagination,
  delay,
  pick,
  omit
};