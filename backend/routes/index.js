/**
 * API Routes Index
 * Central routing file that combines all route modules
 */

const express = require('express');
const influencerRoutes = require('./influencers');

const router = express.Router();

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API version info
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'AI Influencer App API',
    version: '1.0.0',
    endpoints: {
      influencers: '/api/influencers',
      health: '/api/health'
    }
  });
});

// Route modules
router.use('/influencers', influencerRoutes);

// TODO: Add more route modules as the application grows
// router.use('/auth', authRoutes);
// router.use('/posts', postRoutes);
// router.use('/campaigns', campaignRoutes);

module.exports = router;