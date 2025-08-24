/**
 * JWT Authentication Middleware
 * Handles JWT token verification and user authentication
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const jwt = require('jsonwebtoken');
const config = require('../../config');
const logger = require('../../utils/logger');
const { AuthenticationError, AuthorizationError } = require('../errorHandler');

/**
 * JWT Token Service
 */
class JWTService {
  /**
   * Generate JWT token
   * @param {Object} payload - Token payload
   * @param {Object} options - Token options
   * @returns {string} JWT token
   */
  static generateToken(payload, options = {}) {
    const defaultOptions = {
      expiresIn: config.jwt.expiresIn,
      issuer: config.app.name,
      subject: payload.id?.toString()
    };

    return jwt.sign(payload, config.jwt.secret, { ...defaultOptions, ...options });
  }

  /**
   * Generate refresh token
   * @param {Object} payload - Token payload
   * @returns {string} Refresh token
   */
  static generateRefreshToken(payload) {
    return jwt.sign(
      { id: payload.id, type: 'refresh' },
      config.jwt.secret,
      {
        expiresIn: config.jwt.refreshExpiresIn,
        issuer: config.app.name,
        subject: payload.id?.toString()
      }
    );
  }

  /**
   * Verify JWT token
   * @param {string} token - JWT token to verify
   * @returns {Object} Decoded token payload
   */
  static verifyToken(token) {
    try {
      return jwt.verify(token, config.jwt.secret);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new AuthenticationError('Token has expired');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new AuthenticationError('Invalid token');
      }
      throw new AuthenticationError('Token verification failed');
    }
  }

  /**
   * Decode token without verification (for debugging)
   * @param {string} token - JWT token to decode
   * @returns {Object} Decoded token
   */
  static decodeToken(token) {
    return jwt.decode(token, { complete: true });
  }
}

/**
 * Extract token from request headers
 * @param {Object} req - Express request object
 * @returns {string|null} Extracted token
 */
const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  
  // Also check query parameter for websocket connections
  if (req.query.token) {
    return req.query.token;
  }
  
  return null;
};

/**
 * Authentication middleware
 * Verifies JWT token and sets user in request
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const authenticate = async (req, res, next) => {
  try {
    const token = extractToken(req);
    
    if (!token) {
      throw new AuthenticationError('Access token is required');
    }

    // Verify token
    const decoded = JWTService.verifyToken(token);
    
    // TODO: In a real app, you would fetch the user from database
    // For now, we'll simulate user data based on token
    req.user = {
      id: decoded.id,
      username: decoded.username,
      email: decoded.email,
      role: decoded.role || 'user',
      permissions: decoded.permissions || []
    };

    // Log authentication success
    logger.logAuth('token_verified', req.user, req, true);
    
    next();
  } catch (error) {
    logger.logAuth('token_verification_failed', null, req, false);
    next(error);
  }
};

/**
 * Optional authentication middleware
 * Verifies JWT token if present but doesn't require it
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token = extractToken(req);
    
    if (token) {
      const decoded = JWTService.verifyToken(token);
      req.user = {
        id: decoded.id,
        username: decoded.username,
        email: decoded.email,
        role: decoded.role || 'user',
        permissions: decoded.permissions || []
      };
    }
    
    next();
  } catch (error) {
    // For optional auth, we continue even if token is invalid
    next();
  }
};

/**
 * Authorization middleware factory
 * Checks if user has required roles or permissions
 * @param {Array} requiredRoles - Required roles
 * @param {Array} requiredPermissions - Required permissions
 * @returns {Function} Authorization middleware
 */
const authorize = (requiredRoles = [], requiredPermissions = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AuthenticationError('Authentication required'));
    }

    // Check roles
    if (requiredRoles.length > 0) {
      const hasRole = requiredRoles.some(role => req.user.role === role);
      if (!hasRole) {
        logger.logAuth('authorization_failed', req.user, req, false);
        return next(new AuthorizationError(`Required role: ${requiredRoles.join(' or ')}`));
      }
    }

    // Check permissions
    if (requiredPermissions.length > 0) {
      const hasPermission = requiredPermissions.every(permission => 
        req.user.permissions.includes(permission)
      );
      if (!hasPermission) {
        logger.logAuth('authorization_failed', req.user, req, false);
        return next(new AuthorizationError(`Required permissions: ${requiredPermissions.join(', ')}`));
      }
    }

    logger.logAuth('authorization_success', req.user, req, true);
    return next();
  };
};

/**
 * Admin only middleware
 */
const requireAdmin = authorize(['admin']);

/**
 * Moderator or admin middleware
 */
const requireModerator = authorize(['admin', 'moderator']);

/**
 * Check if user owns resource
 * @param {Function} getResourceOwnerId - Function to get resource owner ID
 * @returns {Function} Ownership check middleware
 */
const requireOwnership = (getResourceOwnerId) => {
  return async (req, res, next) => {
    if (!req.user) {
      return next(new AuthenticationError('Authentication required'));
    }

    try {
      const ownerId = await getResourceOwnerId(req);
      
      if (req.user.id !== ownerId && req.user.role !== 'admin') {
        return next(new AuthorizationError('You can only access your own resources'));
      }
      
      return next();
    } catch (error) {
      return next(error);
    }
  };
};

module.exports = {
  JWTService,
  authenticate,
  optionalAuth,
  authorize,
  requireAdmin,
  requireModerator,
  requireOwnership,
  extractToken
};