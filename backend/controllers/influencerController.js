/**
 * Enhanced Influencer Controller
 * Handles all influencer-related business logic with advanced features
 * Enhanced with pagination, filtering, relationships, and comprehensive validation
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const Joi = require('joi');
const { Influencer, User } = require('../models');
const { processQuery } = require('../utils/pagination');
const { asyncHandler, ValidationError, NotFoundError, AuthorizationError } = require('../middleware/errorHandler');

// Enhanced validation schemas
const createInfluencerSchema = Joi.object({
  name: Joi.string().required().trim().min(2).max(100)
    .messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 100 characters'
    }),
  username: Joi.string().required().alphanum().min(3).max(30)
    .messages({
      'string.alphanum': 'Username must contain only alphanumeric characters',
      'string.min': 'Username must be at least 3 characters long',
      'string.max': 'Username cannot exceed 30 characters'
    }),
  email: Joi.string().email().required()
    .messages({
      'string.email': 'Please provide a valid email address'
    }),
  bio: Joi.string().max(500).allow('')
    .messages({
      'string.max': 'Bio cannot exceed 500 characters'
    }),
  avatar: Joi.string().uri().allow('')
    .messages({
      'string.uri': 'Avatar must be a valid URL'
    }),
  category: Joi.string().valid('lifestyle', 'tech', 'fitness', 'travel', 'food', 'fashion').required()
    .messages({
      'any.only': 'Category must be one of: lifestyle, tech, fitness, travel, food, fashion'
    }),
  aiPersonality: Joi.object({
    tone: Joi.string().valid('professional', 'casual', 'humorous', 'inspirational').required()
      .messages({
        'any.only': 'Tone must be one of: professional, casual, humorous, inspirational'
      }),
    topics: Joi.array().items(Joi.string()).min(1).required()
      .messages({
        'array.min': 'At least one topic is required'
      }),
    postingFrequency: Joi.string().valid('daily', 'weekly', 'bi-weekly').required()
      .messages({
        'any.only': 'Posting frequency must be one of: daily, weekly, bi-weekly'
      })
  }).required(),
  socialAccounts: Joi.array().items(
    Joi.object({
      platform: Joi.string().valid('instagram', 'twitter', 'facebook', 'linkedin', 'tiktok', 'youtube').required(),
      handle: Joi.string().required(),
      connected: Joi.boolean().default(false)
    })
  ).default([])
});

const updateInfluencerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  email: Joi.string().email(),
  bio: Joi.string().max(500).allow(''),
  avatar: Joi.string().uri().allow(''),
  category: Joi.string().valid('lifestyle', 'tech', 'fitness', 'travel', 'food', 'fashion'),
  aiPersonality: Joi.object({
    tone: Joi.string().valid('professional', 'casual', 'humorous', 'inspirational'),
    topics: Joi.array().items(Joi.string()).min(1),
    postingFrequency: Joi.string().valid('daily', 'weekly', 'bi-weekly')
  }),
  socialAccounts: Joi.array().items(
    Joi.object({
      platform: Joi.string().valid('instagram', 'twitter', 'facebook', 'linkedin', 'tiktok', 'youtube').required(),
      handle: Joi.string().required(),
      connected: Joi.boolean()
    })
  )
});

const paramIdSchema = Joi.object({
  id: Joi.string().required()
});

/**
 * Get all influencers with advanced filtering, sorting, and pagination
 * @route GET /api/influencers
 * @access Public
 */
const getAllInfluencers = asyncHandler(async (req, res) => {
  const allowedSortFields = ['name', 'username', 'followers', 'category', 'createdAt', 'updatedAt'];
  const allowedFilterFields = ['category', 'followers'];
  const searchFields = ['name', 'username', 'bio', 'category'];

  // Process query with pagination, filtering, and sorting
  const result = processQuery(
    Influencer.getAllInfluencers(),
    req.query,
    {
      allowedSortFields,
      allowedFilterFields,
      searchFields,
      defaultSort: 'createdAt'
    }
  );

  res.json({
    success: true,
    message: 'Influencers retrieved successfully',
    ...result
  });
});

/**
 * Get influencer by ID
 * @route GET /api/influencers/:id
 * @access Public
 */
const getInfluencerById = asyncHandler(async (req, res, next) => {
  // Validate parameters
  const { error: paramError } = paramIdSchema.validate(req.params);
  if (paramError) {
    return next(new ValidationError(paramError.details[0].message));
  }

  const influencer = Influencer.getInfluencerById(req.params.id);
  
  if (!influencer) {
    return next(new NotFoundError(`Influencer with id ${req.params.id}`));
  }

  res.json({
    success: true,
    message: 'Influencer retrieved successfully',
    data: influencer
  });
});

/**
 * Create new influencer
 * @route POST /api/influencers
 * @access Private
 */
const createInfluencer = asyncHandler(async (req, res, next) => {
  // Validate request body
  const { error: bodyError } = createInfluencerSchema.validate(req.body);
  if (bodyError) {
    return next(new ValidationError(bodyError.details[0].message));
  }

  // Check for unique constraints
  const existingInfluencers = Influencer.getAllInfluencers();
  
  const usernameExists = existingInfluencers.some(inf => inf.username === req.body.username);
  if (usernameExists) {
    return next(new ValidationError('Username already exists'));
  }

  const emailExists = existingInfluencers.some(inf => inf.email === req.body.email);
  if (emailExists) {
    return next(new ValidationError('Email already exists'));
  }

  const influencer = Influencer.createInfluencer(req.body);

  // If user is authenticated, associate influencer with user
  if (req.user) {
    try {
      User.addInfluencerToUser(req.user.id, influencer.id);
    } catch (error) {
      // Continue even if user association fails
      console.warn('Failed to associate influencer with user:', error.message);
    }
  }

  res.status(201).json({
    success: true,
    message: 'Influencer created successfully',
    data: influencer
  });
});

/**
 * Update influencer
 * @route PUT /api/influencers/:id
 * @access Private (Owner or Admin)
 */
const updateInfluencer = asyncHandler(async (req, res, next) => {
  // Validate parameters
  const { error: paramError } = paramIdSchema.validate(req.params);
  if (paramError) {
    return next(new ValidationError(paramError.details[0].message));
  }

  // Validate request body
  const { error: bodyError } = updateInfluencerSchema.validate(req.body);
  if (bodyError) {
    return next(new ValidationError(bodyError.details[0].message));
  }

  // Check if influencer exists
  let influencer = Influencer.getInfluencerById(req.params.id);
  if (!influencer) {
    return next(new NotFoundError(`Influencer with id ${req.params.id}`));
  }

  // Check ownership if user is authenticated and not admin
  if (req.user && req.user.role !== 'admin') {
    const user = User.getUserById(req.user.id);
    if (!user.influencers.includes(req.params.id)) {
      return next(new AuthorizationError('You can only update your own influencers'));
    }
  }

  // Check for unique constraints if updating username or email
  const existingInfluencers = Influencer.getAllInfluencers();
  
  if (req.body.username) {
    const usernameExists = existingInfluencers.some(
      inf => inf.username === req.body.username && inf.id !== req.params.id
    );
    if (usernameExists) {
      return next(new ValidationError('Username already exists'));
    }
  }

  if (req.body.email) {
    const emailExists = existingInfluencers.some(
      inf => inf.email === req.body.email && inf.id !== req.params.id
    );
    if (emailExists) {
      return next(new ValidationError('Email already exists'));
    }
  }

  influencer = Influencer.updateInfluencer(req.params.id, req.body);

  res.json({
    success: true,
    message: 'Influencer updated successfully',
    data: influencer
  });
});

/**
 * Delete influencer
 * @route DELETE /api/influencers/:id
 * @access Private (Owner or Admin)
 */
const deleteInfluencer = asyncHandler(async (req, res, next) => {
  // Validate parameters
  const { error: paramError } = paramIdSchema.validate(req.params);
  if (paramError) {
    return next(new ValidationError(paramError.details[0].message));
  }

  // Check if influencer exists
  const influencer = Influencer.getInfluencerById(req.params.id);
  if (!influencer) {
    return next(new NotFoundError(`Influencer with id ${req.params.id}`));
  }

  // Check ownership if user is authenticated and not admin
  if (req.user && req.user.role !== 'admin') {
    const user = User.getUserById(req.user.id);
    if (!user.influencers.includes(req.params.id)) {
      return next(new AuthorizationError('You can only delete your own influencers'));
    }
  }

  const deleted = Influencer.deleteInfluencer(req.params.id);

  if (!deleted) {
    return next(new NotFoundError(`Influencer with id ${req.params.id}`));
  }

  // Remove from user's influencer list if user is authenticated
  if (req.user) {
    try {
      User.removeInfluencerFromUser(req.user.id, req.params.id);
    } catch (error) {
      // Continue even if user disassociation fails
      console.warn('Failed to remove influencer from user:', error.message);
    }
  }

  res.json({
    success: true,
    message: 'Influencer deleted successfully'
  });
});

/**
 * Get influencer categories
 * @route GET /api/influencers/categories
 * @access Public
 */
const getCategories = asyncHandler(async (req, res) => {
  const categories = [
    {
      name: 'lifestyle',
      description: 'Lifestyle and personal development content',
      count: Influencer.getAllInfluencers().filter(i => i.category === 'lifestyle').length
    },
    {
      name: 'tech',
      description: 'Technology and software development content',
      count: Influencer.getAllInfluencers().filter(i => i.category === 'tech').length
    },
    {
      name: 'fitness',
      description: 'Health, fitness, and wellness content',
      count: Influencer.getAllInfluencers().filter(i => i.category === 'fitness').length
    },
    {
      name: 'travel',
      description: 'Travel and adventure content',
      count: Influencer.getAllInfluencers().filter(i => i.category === 'travel').length
    },
    {
      name: 'food',
      description: 'Food, cooking, and culinary content',
      count: Influencer.getAllInfluencers().filter(i => i.category === 'food').length
    },
    {
      name: 'fashion',
      description: 'Fashion, style, and beauty content',
      count: Influencer.getAllInfluencers().filter(i => i.category === 'fashion').length
    }
  ];

  res.json({
    success: true,
    message: 'Categories retrieved successfully',
    data: categories
  });
});

/**
 * Get influencers by category
 * @route GET /api/influencers/category/:category
 * @access Public
 */
const getInfluencersByCategory = asyncHandler(async (req, res, next) => {
  const { category } = req.params;
  const validCategories = ['lifestyle', 'tech', 'fitness', 'travel', 'food', 'fashion'];

  if (!validCategories.includes(category)) {
    return next(new ValidationError(`Invalid category. Must be one of: ${validCategories.join(', ')}`));
  }

  const allowedSortFields = ['name', 'username', 'followers', 'createdAt', 'updatedAt'];
  const allowedFilterFields = ['followers'];
  const searchFields = ['name', 'username', 'bio'];

  // Filter influencers by category first
  const categoryInfluencers = Influencer.getAllInfluencers()
    .filter(influencer => influencer.category === category);

  // Process query with pagination, filtering, and sorting
  const result = processQuery(
    categoryInfluencers,
    req.query,
    {
      allowedSortFields,
      allowedFilterFields,
      searchFields,
      defaultSort: 'followers'
    }
  );

  res.json({
    success: true,
    message: `${category} influencers retrieved successfully`,
    ...result,
    category
  });
});

/**
 * Search influencers
 * @route GET /api/influencers/search
 * @access Public
 */
const searchInfluencers = asyncHandler(async (req, res, next) => {
  const { q: query } = req.query;

  if (!query || query.trim().length === 0) {
    return next(new ValidationError('Search query is required'));
  }

  if (query.length < 2) {
    return next(new ValidationError('Search query must be at least 2 characters long'));
  }

  const searchTerm = query.toLowerCase().trim();
  const allInfluencers = Influencer.getAllInfluencers();

  // Search in multiple fields
  const searchResults = allInfluencers.filter(influencer => 
    influencer.name.toLowerCase().includes(searchTerm) ||
    influencer.username.toLowerCase().includes(searchTerm) ||
    influencer.bio.toLowerCase().includes(searchTerm) ||
    influencer.category.toLowerCase().includes(searchTerm) ||
    influencer.aiPersonality.topics.some(topic => 
      topic.toLowerCase().includes(searchTerm)
    )
  );

  // Apply pagination to search results
  const result = processQuery(
    searchResults,
    req.query,
    {
      allowedSortFields: ['name', 'username', 'followers', 'createdAt'],
      defaultSort: 'followers'
    }
  );

  res.json({
    success: true,
    message: `Search results for "${query}"`,
    ...result,
    searchQuery: query
  });
});

module.exports = {
  getAllInfluencers,
  getInfluencerById,
  createInfluencer,
  updateInfluencer,
  deleteInfluencer,
  getCategories,
  getInfluencersByCategory,
  searchInfluencers
};