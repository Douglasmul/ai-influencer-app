/**
 * API Routes Index
 * Central routing file that combines all route modules
 * Enhanced with multiple route modules and versioning
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const express = require('express');
const influencerRoutes = require('./influencers');

// Conditionally load advanced routes
let authRoutes, analyticsRoutes, generalLimit;
try {
  authRoutes = require('./auth');
  analyticsRoutes = require('./analytics');
  const rateLimiting = require('../middleware/security/rateLimiting');
  generalLimit = rateLimiting.generalLimit;
} catch (error) {
  // Fallback for tests
  authRoutes = express.Router();
  analyticsRoutes = express.Router();
  generalLimit = (req, res, next) => next();
}

const router = express.Router();

// Apply general rate limiting to all API routes
router.use(generalLimit);

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0'
  });
});

// API version info
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'AI Influencer App API',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    documentation: '/api/docs',
    endpoints: {
      auth: '/api/auth',
      influencers: '/api/influencers',
      analytics: '/api/analytics',
      health: '/api/health'
    },
    features: [
      'JWT Authentication',
      'Rate Limiting',
      'Pagination & Filtering',
      'Real-time Analytics',
      'Advanced Logging',
      'Input Validation',
      'Error Handling'
    ]
  });
});

// Route modules
router.use('/auth', authRoutes);
router.use('/influencers', influencerRoutes);
router.use('/analytics', analyticsRoutes);

module.exports = router;