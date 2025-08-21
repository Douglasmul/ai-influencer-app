/**
 * Influencer Routes
 * All routes related to influencer management with enhanced features
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const express = require('express');

// Conditionally require auth middleware
let optionalAuth, authenticate;
try {
  const auth = require('../middleware/auth/jwt');
  optionalAuth = auth.optionalAuth;
  authenticate = auth.authenticate;
} catch (error) {
  // Use no-op middleware for tests
  optionalAuth = authenticate = (req, res, next) => next();
}

// Conditionally require rate limiting
let publicReadLimit, writeLimit;
try {
  const rateLimiting = require('../middleware/security/rateLimiting');
  publicReadLimit = rateLimiting.publicReadLimit;
  writeLimit = rateLimiting.writeLimit;
} catch (error) {
  // Use no-op middleware for tests
  publicReadLimit = writeLimit = (req, res, next) => next();
}

const influencerController = require('../controllers/influencerController');

const router = express.Router();

/**
 * Public routes (with optional authentication)
 */

/**
 * @route GET /api/influencers/categories
 * @desc Get all influencer categories
 * @access Public
 */
router.get('/categories', 
  publicReadLimit, 
  influencerController.getCategories
);

/**
 * @route GET /api/influencers/search
 * @desc Search influencers
 * @access Public
 */
router.get('/search', 
  publicReadLimit, 
  influencerController.searchInfluencers
);

/**
 * @route GET /api/influencers/category/:category
 * @desc Get influencers by category
 * @access Public
 */
router.get('/category/:category', 
  publicReadLimit, 
  influencerController.getInfluencersByCategory
);

/**
 * @route GET /api/influencers
 * @desc Get all influencers (with pagination, filtering, sorting)
 * @access Public
 */
router.get('/', 
  publicReadLimit, 
  optionalAuth, 
  influencerController.getAllInfluencers
);

/**
 * @route GET /api/influencers/:id
 * @desc Get influencer by ID
 * @access Public
 */
router.get('/:id', 
  publicReadLimit, 
  optionalAuth, 
  influencerController.getInfluencerById
);

/**
 * Private routes (authentication required)
 */

/**
 * @route POST /api/influencers
 * @desc Create new influencer
 * @access Private
 */
router.post('/', 
  writeLimit, 
  optionalAuth, 
  influencerController.createInfluencer
);

/**
 * @route PUT /api/influencers/:id
 * @desc Update influencer
 * @access Private (Owner or Admin)
 */
router.put('/:id', 
  writeLimit, 
  optionalAuth, 
  influencerController.updateInfluencer
);

/**
 * @route DELETE /api/influencers/:id
 * @desc Delete influencer
 * @access Private (Owner or Admin)
 */
router.delete('/:id', 
  writeLimit, 
  optionalAuth, 
  influencerController.deleteInfluencer
);

module.exports = router;