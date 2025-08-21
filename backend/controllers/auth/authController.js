/**
 * Authentication Controller
 * Handles user authentication, registration, and session management
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const Joi = require('joi');
const bcrypt = require('bcryptjs');
const config = require('../../config');
const logger = require('../../utils/logger');
const { User } = require('../../models');
const { JWTService } = require('../../middleware/auth/jwt');
const { 
  asyncHandler, 
  ValidationError, 
  AuthenticationError,
  ConflictError 
} = require('../../middleware/errorHandler');

/**
 * Validation schemas for authentication
 */
const registerSchema = Joi.object({
  username: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .required()
    .messages({
      'string.alphanum': 'Username must contain only alphanumeric characters',
      'string.min': 'Username must be at least 3 characters long',
      'string.max': 'Username cannot exceed 30 characters'
    }),
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address'
    }),
  password: Joi.string()
    .min(6)
    .max(128)
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)'))
    .required()
    .messages({
      'string.min': 'Password must be at least 6 characters long',
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    }),
  firstName: Joi.string()
    .trim()
    .min(1)
    .max(50)
    .required()
    .messages({
      'string.min': 'First name is required',
      'string.max': 'First name cannot exceed 50 characters'
    }),
  lastName: Joi.string()
    .trim()
    .min(1)
    .max(50)
    .required()
    .messages({
      'string.min': 'Last name is required',
      'string.max': 'Last name cannot exceed 50 characters'
    }),
  avatar: Joi.string().uri().allow('').optional()
});

const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address'
    }),
  password: Joi.string()
    .required()
    .messages({
      'string.empty': 'Password is required'
    })
});

const changePasswordSchema = Joi.object({
  currentPassword: Joi.string()
    .required()
    .messages({
      'string.empty': 'Current password is required'
    }),
  newPassword: Joi.string()
    .min(6)
    .max(128)
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)'))
    .required()
    .messages({
      'string.min': 'New password must be at least 6 characters long',
      'string.pattern.base': 'New password must contain at least one uppercase letter, one lowercase letter, and one number'
    })
});

const forgotPasswordSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address'
    })
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string()
    .required()
    .messages({
      'string.empty': 'Refresh token is required'
    })
});

/**
 * Register new user
 * @route POST /api/auth/register
 * @access Public
 */
const register = asyncHandler(async (req, res, next) => {
  // Validate request body
  const { error } = registerSchema.validate(req.body);
  if (error) {
    return next(new ValidationError(error.details[0].message));
  }

  const { username, email, password, firstName, lastName, avatar } = req.body;

  try {
    // Create user
    const user = await User.createUser({
      username,
      email,
      password,
      firstName,
      lastName,
      avatar
    });

    // Generate tokens
    const accessToken = JWTService.generateToken({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    });

    const refreshToken = JWTService.generateRefreshToken({
      id: user.id
    });

    // Log successful registration
    logger.logAuth('register', user, req, true);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          avatar: user.avatar,
          role: user.role,
          createdAt: user.createdAt
        },
        tokens: {
          accessToken,
          refreshToken
        }
      }
    });
  } catch (error) {
    if (error instanceof ConflictError) {
      return next(error);
    }
    logger.logAuth('register_failed', null, req, false);
    throw error;
  }
});

/**
 * Login user
 * @route POST /api/auth/login
 * @access Public
 */
const login = asyncHandler(async (req, res, next) => {
  // Validate request body
  const { error } = loginSchema.validate(req.body);
  if (error) {
    return next(new ValidationError(error.details[0].message));
  }

  const { email, password } = req.body;

  // Check if account is locked
  if (User.isAccountLocked(email)) {
    logger.logAuth('login_attempt_locked', null, req, false);
    return next(new AuthenticationError('Account temporarily locked due to too many failed attempts'));
  }

  try {
    // Verify credentials
    const user = await User.verifyPassword(email, password);
    
    if (!user) {
      await User.handleFailedLogin(email);
      logger.logAuth('login_failed', null, req, false);
      return next(new AuthenticationError('Invalid email or password'));
    }

    // Check if user is active
    if (!user.isActive) {
      logger.logAuth('login_inactive_user', user, req, false);
      return next(new AuthenticationError('Account is deactivated'));
    }

    // Handle successful login
    await User.handleSuccessfulLogin(email);

    // Generate tokens
    const accessToken = JWTService.generateToken({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    });

    const refreshToken = JWTService.generateRefreshToken({
      id: user.id
    });

    // Log successful login
    logger.logAuth('login', user, req, true);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          avatar: user.avatar,
          role: user.role,
          lastLogin: user.lastLogin
        },
        tokens: {
          accessToken,
          refreshToken
        }
      }
    });
  } catch (error) {
    logger.logAuth('login_error', null, req, false);
    throw error;
  }
});

/**
 * Refresh access token
 * @route POST /api/auth/refresh
 * @access Public
 */
const refreshToken = asyncHandler(async (req, res, next) => {
  // Validate request body
  const { error } = refreshTokenSchema.validate(req.body);
  if (error) {
    return next(new ValidationError(error.details[0].message));
  }

  const { refreshToken } = req.body;

  try {
    // Verify refresh token
    const decoded = JWTService.verifyToken(refreshToken);
    
    if (decoded.type !== 'refresh') {
      return next(new AuthenticationError('Invalid refresh token'));
    }

    // Get user
    const user = User.getUserById(decoded.id);
    
    if (!user || !user.isActive) {
      return next(new AuthenticationError('User not found or inactive'));
    }

    // Generate new access token
    const newAccessToken = JWTService.generateToken({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    });

    logger.logAuth('token_refresh', user, req, true);

    res.json({
      success: true,
      message: 'Token refreshed successfully',
      data: {
        accessToken: newAccessToken
      }
    });
  } catch (error) {
    logger.logAuth('token_refresh_failed', null, req, false);
    return next(new AuthenticationError('Invalid refresh token'));
  }
});

/**
 * Get current user profile
 * @route GET /api/auth/me
 * @access Private
 */
const getMe = asyncHandler(async (req, res) => {
  const user = User.getUserById(req.user.id);
  
  if (!user) {
    return next(new AuthenticationError('User not found'));
  }

  res.json({
    success: true,
    data: {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
        role: user.role,
        isVerified: user.isVerified,
        preferences: user.preferences,
        influencers: user.influencers,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        lastLogin: user.lastLogin
      }
    }
  });
});

/**
 * Update user profile
 * @route PUT /api/auth/me
 * @access Private
 */
const updateProfile = asyncHandler(async (req, res, next) => {
  const allowedUpdates = ['firstName', 'lastName', 'avatar', 'preferences'];
  const updates = {};

  // Filter allowed updates
  for (const key of allowedUpdates) {
    if (req.body[key] !== undefined) {
      updates[key] = req.body[key];
    }
  }

  if (Object.keys(updates).length === 0) {
    return next(new ValidationError('No valid fields provided for update'));
  }

  // Validate preferences if provided
  if (updates.preferences) {
    const preferencesSchema = Joi.object({
      notifications: Joi.boolean(),
      theme: Joi.string().valid('light', 'dark'),
      language: Joi.string().min(2).max(5)
    });

    const { error } = preferencesSchema.validate(updates.preferences);
    if (error) {
      return next(new ValidationError(error.details[0].message));
    }
  }

  try {
    const updatedUser = await User.updateUser(req.user.id, updates);
    
    if (!updatedUser) {
      return next(new AuthenticationError('User not found'));
    }

    logger.info('User profile updated', {
      userId: req.user.id,
      updatedFields: Object.keys(updates)
    });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: updatedUser
      }
    });
  } catch (error) {
    throw error;
  }
});

/**
 * Change password
 * @route PUT /api/auth/change-password
 * @access Private
 */
const changePassword = asyncHandler(async (req, res, next) => {
  // Validate request body
  const { error } = changePasswordSchema.validate(req.body);
  if (error) {
    return next(new ValidationError(error.details[0].message));
  }

  const { currentPassword, newPassword } = req.body;

  try {
    // Verify current password
    const user = await User.verifyPassword(req.user.email, currentPassword);
    
    if (!user) {
      logger.logAuth('password_change_failed', req.user, req, false);
      return next(new AuthenticationError('Current password is incorrect'));
    }

    // Update password
    await User.updateUser(req.user.id, { password: newPassword });

    logger.logAuth('password_changed', req.user, req, true);

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    throw error;
  }
});

/**
 * Logout user (invalidate token - would require token blacklist in production)
 * @route POST /api/auth/logout
 * @access Private
 */
const logout = asyncHandler(async (req, res) => {
  // In a real application, you would add the token to a blacklist
  // For now, we'll just log the logout event
  
  logger.logAuth('logout', req.user, req, true);

  res.json({
    success: true,
    message: 'Logged out successfully'
  });
});

/**
 * Forgot password (placeholder - would integrate with email service)
 * @route POST /api/auth/forgot-password
 * @access Public
 */
const forgotPassword = asyncHandler(async (req, res, next) => {
  // Validate request body
  const { error } = forgotPasswordSchema.validate(req.body);
  if (error) {
    return next(new ValidationError(error.details[0].message));
  }

  const { email } = req.body;

  const user = User.getUserByEmail(email);
  
  if (!user) {
    // Don't reveal if email exists or not for security
    return res.json({
      success: true,
      message: 'If the email exists, a password reset link has been sent'
    });
  }

  // TODO: Generate reset token and send email
  // For now, just log the request
  logger.info('Password reset requested', {
    email,
    userId: user.id,
    ip: req.ip
  });

  res.json({
    success: true,
    message: 'If the email exists, a password reset link has been sent'
  });
});

module.exports = {
  register,
  login,
  refreshToken,
  getMe,
  updateProfile,
  changePassword,
  logout,
  forgotPassword
};