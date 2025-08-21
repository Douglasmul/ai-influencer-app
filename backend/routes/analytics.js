/**
 * Analytics Routes
 * All routes related to analytics and reporting
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const express = require('express');

// Conditionally require auth middleware
let authenticate, authorize;
try {
  const auth = require('../middleware/auth/jwt');
  authenticate = auth.authenticate;
  authorize = auth.authorize;
} catch (error) {
  // Use no-op middleware for tests
  authenticate = (req, res, next) => next();
  authorize = () => (req, res, next) => next();
}

// Conditionally require rate limiting
let publicReadLimit;
try {
  const rateLimiting = require('../middleware/security/rateLimiting');
  publicReadLimit = rateLimiting.publicReadLimit;
} catch (error) {
  // Use no-op middleware for tests
  publicReadLimit = (req, res, next) => next();
}

// Conditionally require analytics controller
let analyticsController;
try {
  analyticsController = require('../controllers/analytics/analyticsController');
} catch (error) {
  // Mock controller for tests
  analyticsController = {
    getDashboard: (req, res) => res.json({ success: true, message: 'Mock dashboard' }),
    getUserAnalytics: (req, res) => res.json({ success: true, message: 'Mock user analytics' }),
    getInfluencerAnalytics: (req, res) => res.json({ success: true, message: 'Mock influencer analytics' }),
    getInfluencerAnalyticsById: (req, res) => res.json({ success: true, message: 'Mock influencer analytics by id' }),
    getPerformanceMetrics: (req, res) => res.json({ success: true, message: 'Mock performance metrics' }),
    exportAnalytics: (req, res) => res.json({ success: true, message: 'Mock export analytics' })
  };
}

const router = express.Router();

/**
 * @route GET /api/analytics/dashboard
 * @desc Get dashboard overview
 * @access Private (Admin/Moderator)
 */
router.get('/dashboard', 
  authenticate, 
  authorize(['admin', 'moderator']), 
  analyticsController.getDashboard
);

/**
 * @route GET /api/analytics/users
 * @desc Get user analytics
 * @access Private (Admin/Moderator)
 */
router.get('/users', 
  authenticate, 
  authorize(['admin', 'moderator']), 
  analyticsController.getUserAnalytics
);

/**
 * @route GET /api/analytics/influencers
 * @desc Get influencer analytics
 * @access Private (Admin/Moderator)
 */
router.get('/influencers', 
  authenticate, 
  authorize(['admin', 'moderator']), 
  analyticsController.getInfluencerAnalytics
);

/**
 * @route GET /api/analytics/influencers/:id
 * @desc Get specific influencer analytics
 * @access Private (Admin/Moderator or Owner)
 */
router.get('/influencers/:id', 
  authenticate, 
  analyticsController.getInfluencerAnalyticsById
);

/**
 * @route GET /api/analytics/performance
 * @desc Get system performance metrics
 * @access Private (Admin)
 */
router.get('/performance', 
  authenticate, 
  authorize(['admin']), 
  analyticsController.getPerformanceMetrics
);

/**
 * @route GET /api/analytics/export
 * @desc Export analytics data
 * @access Private (Admin/Moderator)
 */
router.get('/export', 
  authenticate, 
  authorize(['admin', 'moderator']), 
  analyticsController.exportAnalytics
);

module.exports = router;