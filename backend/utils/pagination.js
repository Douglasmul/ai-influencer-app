/**
 * Pagination Utilities
 * Advanced pagination, sorting, and filtering helpers
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const config = require('../../config');
const { ValidationError } = require('../../middleware/errorHandler');

/**
 * Parse pagination parameters from request
 * @param {Object} query - Request query parameters
 * @returns {Object} Parsed pagination options
 */
const parsePagination = (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || config.pagination.defaultLimit;

  // Validate pagination parameters
  if (page < 1) {
    throw new ValidationError('Page number must be positive');
  }

  if (limit < 1) {
    throw new ValidationError('Limit must be positive');
  }

  if (limit > config.pagination.maxLimit) {
    throw new ValidationError(`Limit cannot exceed ${config.pagination.maxLimit}`);
  }

  const offset = (page - 1) * limit;

  return {
    page,
    limit,
    offset
  };
};

/**
 * Parse sorting parameters from request
 * @param {Object} query - Request query parameters
 * @param {Array} allowedFields - Fields allowed for sorting
 * @returns {Object} Parsed sorting options
 */
const parseSorting = (query, allowedFields = []) => {
  const sortBy = query.sortBy || 'createdAt';
  const sortOrder = query.sortOrder?.toLowerCase() === 'asc' ? 'asc' : 'desc';

  // Validate sort field
  if (allowedFields.length > 0 && !allowedFields.includes(sortBy)) {
    throw new ValidationError(`Invalid sort field. Allowed: ${allowedFields.join(', ')}`);
  }

  return {
    sortBy,
    sortOrder,
    // Helper for array sorting
    sortFunction: (a, b) => {
      const aValue = getNestedValue(a, sortBy);
      const bValue = getNestedValue(b, sortBy);

      if (aValue === bValue) {
        return 0;
      }
      
      const comparison = aValue < bValue ? -1 : 1;
      return sortOrder === 'asc' ? comparison : -comparison;
    }
  };
};

/**
 * Parse filtering parameters from request
 * @param {Object} query - Request query parameters
 * @param {Array} allowedFields - Fields allowed for filtering
 * @returns {Object} Parsed filtering options
 */
const parseFiltering = (query, allowedFields = []) => {
  const filters = {};

  // Extract filter parameters (exclude pagination and sorting)
  const excludeParams = ['page', 'limit', 'sortBy', 'sortOrder', 'search'];
  
  for (const [key, value] of Object.entries(query)) {
    if (!excludeParams.includes(key)) {
      if (allowedFields.length === 0 || allowedFields.includes(key)) {
        filters[key] = parseFilterValue(value);
      }
    }
  }

  // Handle search parameter
  if (query.search) {
    filters.search = query.search.trim();
  }

  return filters;
};

/**
 * Parse individual filter value with operators
 * @param {string} value - Filter value string
 * @returns {Object} Parsed filter with operator
 */
const parseFilterValue = (value) => {
  // Handle range operators (e.g., followers[gte]=1000&followers[lte]=10000)
  if (value.includes('[') && value.includes(']')) {
    const operatorMatch = value.match(/\[(\w+)\](.+)/);
    if (operatorMatch) {
      const [, operator, operatorValue] = operatorMatch;
      return {
        operator,
        value: castValue(operatorValue)
      };
    }
  }

  // Handle comma-separated values (e.g., category=tech,lifestyle)
  if (value.includes(',')) {
    return {
      operator: 'in',
      value: value.split(',').map(v => castValue(v.trim()))
    };
  }

  // Simple equality
  return {
    operator: 'eq',
    value: castValue(value)
  };
};

/**
 * Cast string value to appropriate type
 * @param {string} value - String value to cast
 * @returns {*} Casted value
 */
const castValue = (value) => {
  // Boolean
  if (value === 'true') {
    return true;
  }
  if (value === 'false') {
    return false;
  }

  // Number
  if (!isNaN(value) && !isNaN(parseFloat(value))) {
    return parseFloat(value);
  }

  // Date (ISO format)
  if (value.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)) {
    return new Date(value);
  }

  // String
  return value;
};

/**
 * Apply filters to array of objects
 * @param {Array} data - Array to filter
 * @param {Object} filters - Filter conditions
 * @param {Array} searchFields - Fields to search in
 * @returns {Array} Filtered array
 */
const applyFilters = (data, filters, searchFields = []) => {
  let filtered = [...data];

  // Apply search filter
  if (filters.search && searchFields.length > 0) {
    const searchTerm = filters.search.toLowerCase();
    filtered = filtered.filter(item => 
      searchFields.some(field => {
        const value = getNestedValue(item, field);
        return value && value.toString().toLowerCase().includes(searchTerm);
      })
    );
  }

  // Apply other filters
  for (const [field, filter] of Object.entries(filters)) {
    if (field === 'search') {
      continue;
    }

    filtered = filtered.filter(item => {
      const value = getNestedValue(item, field);
      return matchesFilter(value, filter);
    });
  }

  return filtered;
};

/**
 * Check if value matches filter condition
 * @param {*} value - Value to check
 * @param {Object} filter - Filter condition
 * @returns {boolean} True if matches
 */
const matchesFilter = (value, filter) => {
  const { operator, value: filterValue } = filter;

  switch (operator) {
  case 'eq':
    return value === filterValue;
  case 'ne':
    return value !== filterValue;
  case 'gt':
    return value > filterValue;
  case 'gte':
    return value >= filterValue;
  case 'lt':
    return value < filterValue;
  case 'lte':
    return value <= filterValue;
  case 'in':
    return Array.isArray(filterValue) && filterValue.includes(value);
  case 'nin':
    return Array.isArray(filterValue) && !filterValue.includes(value);
  case 'regex':
    return new RegExp(filterValue, 'i').test(value);
  case 'exists':
    return filterValue ? value !== null && value !== undefined : value === null;
  default:
    return value === filterValue;
  }
};

/**
 * Get nested value from object using dot notation
 * @param {Object} obj - Object to get value from
 * @param {string} path - Dot notation path (e.g., 'user.profile.name')
 * @returns {*} Value at path
 */
const getNestedValue = (obj, path) => {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : null;
  }, obj);
};

/**
 * Create pagination metadata
 * @param {number} page - Current page
 * @param {number} limit - Items per page
 * @param {number} total - Total items
 * @returns {Object} Pagination metadata
 */
const createPaginationMeta = (page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  const hasNext = page < totalPages;
  const hasPrev = page > 1;

  return {
    page,
    limit,
    total,
    totalPages,
    hasNext,
    hasPrev,
    ...(hasNext && { nextPage: page + 1 }),
    ...(hasPrev && { prevPage: page - 1 })
  };
};

/**
 * Complete pagination processing
 * @param {Array} data - Data array to paginate
 * @param {Object} query - Request query parameters
 * @param {Object} options - Processing options
 * @returns {Object} Processed result with data and metadata
 */
const processQuery = (data, query, options = {}) => {
  const {
    allowedSortFields = [],
    allowedFilterFields = [],
    searchFields = [],
    defaultSort = 'createdAt'
  } = options;

  // Parse query parameters
  const pagination = parsePagination(query);
  const sorting = parseSorting({ sortBy: defaultSort, ...query }, allowedSortFields);
  const filters = parseFiltering(query, allowedFilterFields);

  // Apply filtering
  let processed = applyFilters(data, filters, searchFields);

  // Apply sorting
  processed.sort(sorting.sortFunction);

  // Calculate total before pagination
  const total = processed.length;

  // Apply pagination
  const paginatedData = processed.slice(
    pagination.offset,
    pagination.offset + pagination.limit
  );

  // Create response
  return {
    data: paginatedData,
    pagination: createPaginationMeta(pagination.page, pagination.limit, total),
    filters: Object.keys(filters).length > 0 ? filters : undefined,
    sorting: {
      sortBy: sorting.sortBy,
      sortOrder: sorting.sortOrder
    }
  };
};

module.exports = {
  parsePagination,
  parseSorting,
  parseFiltering,
  applyFilters,
  createPaginationMeta,
  processQuery,
  getNestedValue,
  matchesFilter,
  castValue
};