/**
 * Influencer Controller
 * Handles all influencer-related business logic
 */

const Joi = require('joi');
const { Influencer } = require('../models');
const { asyncHandler, AppError } = require('../middleware');

// Validation schemas
const createInfluencerSchema = Joi.object({
  name: Joi.string().required().trim().min(2).max(100),
  username: Joi.string().required().alphanum().min(3).max(30),
  email: Joi.string().email().required(),
  bio: Joi.string().max(500).allow(''),
  avatar: Joi.string().uri().allow(''),
  category: Joi.string().valid('lifestyle', 'tech', 'fitness', 'travel', 'food', 'fashion').required(),
  aiPersonality: Joi.object({
    tone: Joi.string().valid('professional', 'casual', 'humorous', 'inspirational').required(),
    topics: Joi.array().items(Joi.string()).min(1).required(),
    postingFrequency: Joi.string().valid('daily', 'weekly', 'bi-weekly').required()
  }).required(),
  socialAccounts: Joi.array().items(
    Joi.object({
      platform: Joi.string().valid('instagram', 'twitter', 'linkedin', 'tiktok').required(),
      handle: Joi.string().required(),
      connected: Joi.boolean().default(false)
    })
  ).min(1).required()
});

const updateInfluencerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  username: Joi.string().alphanum().min(3).max(30),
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
      platform: Joi.string().valid('instagram', 'twitter', 'linkedin', 'tiktok').required(),
      handle: Joi.string().required(),
      connected: Joi.boolean().default(false)
    })
  ).min(1)
}).min(1);

const paramIdSchema = Joi.object({
  id: Joi.string().required()
});

/**
 * Get all influencers
 * @route GET /api/influencers
 * @access Public
 */
const getAllInfluencers = asyncHandler(async (req, res) => {
  const influencers = Influencer.getAllInfluencers();
  
  return res.status(200).json({
    success: true,
    count: influencers.length,
    data: influencers
  });
});

/**
 * Get single influencer by ID
 * @route GET /api/influencers/:id
 * @access Public
 */
const getInfluencer = asyncHandler(async (req, res, next) => {
  // Validate parameters
  const { error } = paramIdSchema.validate(req.params);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  const influencer = Influencer.getInfluencerById(req.params.id);
  
  if (!influencer) {
    return next(new AppError(`Influencer not found with id of ${req.params.id}`, 404));
  }

  return res.status(200).json({
    success: true,
    data: influencer
  });
});

/**
 * Create new influencer
 * @route POST /api/influencers
 * @access Public
 */
const createInfluencer = asyncHandler(async (req, res, next) => {
  // Validate request body
  const { error } = createInfluencerSchema.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  // Check if username already exists
  const existingInfluencers = Influencer.getAllInfluencers();
  const usernameExists = existingInfluencers.some(inf => inf.username === req.body.username);
  if (usernameExists) {
    return next(new AppError('Username already exists', 400));
  }

  // Check if email already exists
  const emailExists = existingInfluencers.some(inf => inf.email === req.body.email);
  if (emailExists) {
    return next(new AppError('Email already exists', 400));
  }

  const influencer = Influencer.createInfluencer(req.body);

  return res.status(201).json({
    success: true,
    message: 'Influencer created successfully',
    data: influencer
  });
});

/**
 * Update influencer
 * @route PUT /api/influencers/:id
 * @access Public
 */
const updateInfluencer = asyncHandler(async (req, res, next) => {
  // Validate parameters
  const { error: paramError } = paramIdSchema.validate(req.params);
  if (paramError) {
    return next(new AppError(paramError.details[0].message, 400));
  }

  // Validate request body
  const { error: bodyError } = updateInfluencerSchema.validate(req.body);
  if (bodyError) {
    return next(new AppError(bodyError.details[0].message, 400));
  }

  // Check if influencer exists
  let influencer = Influencer.getInfluencerById(req.params.id);
  if (!influencer) {
    return next(new AppError(`Influencer not found with id of ${req.params.id}`, 404));
  }

  // Check for unique constraints if updating username or email
  const existingInfluencers = Influencer.getAllInfluencers();
  
  if (req.body.username) {
    const usernameExists = existingInfluencers.some(
      inf => inf.username === req.body.username && inf.id !== req.params.id
    );
    if (usernameExists) {
      return next(new AppError('Username already exists', 400));
    }
  }

  if (req.body.email) {
    const emailExists = existingInfluencers.some(
      inf => inf.email === req.body.email && inf.id !== req.params.id
    );
    if (emailExists) {
      return next(new AppError('Email already exists', 400));
    }
  }

  influencer = Influencer.updateInfluencer(req.params.id, req.body);

  return res.status(200).json({
    success: true,
    message: 'Influencer updated successfully',
    data: influencer
  });
});

/**
 * Delete influencer
 * @route DELETE /api/influencers/:id
 * @access Public
 */
const deleteInfluencer = asyncHandler(async (req, res, next) => {
  // Validate parameters
  const { error } = paramIdSchema.validate(req.params);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }

  const influencer = Influencer.getInfluencerById(req.params.id);
  if (!influencer) {
    return next(new AppError(`Influencer not found with id of ${req.params.id}`, 404));
  }

  const deleted = Influencer.deleteInfluencer(req.params.id);
  
  if (!deleted) {
    return next(new AppError('Error deleting influencer', 500));
  }

  return res.status(200).json({
    success: true,
    message: 'Influencer deleted successfully',
    data: {}
  });
});

module.exports = {
  getAllInfluencers,
  getInfluencer,
  createInfluencer,
  updateInfluencer,
  deleteInfluencer
};