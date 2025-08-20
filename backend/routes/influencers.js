/**
 * Influencer Routes
 * Defines all routes for influencer management
 */

const express = require('express');
const { influencerController } = require('../controllers');

const router = express.Router();

/**
 * @route   GET /api/influencers
 * @desc    Get all influencers
 * @access  Public
 */
router.get('/', influencerController.getAllInfluencers);

/**
 * @route   GET /api/influencers/:id
 * @desc    Get single influencer by ID
 * @access  Public
 */
router.get('/:id', influencerController.getInfluencer);

/**
 * @route   POST /api/influencers
 * @desc    Create new influencer
 * @access  Public
 */
router.post('/', influencerController.createInfluencer);

/**
 * @route   PUT /api/influencers/:id
 * @desc    Update influencer
 * @access  Public
 */
router.put('/:id', influencerController.updateInfluencer);

/**
 * @route   DELETE /api/influencers/:id
 * @desc    Delete influencer
 * @access  Public
 */
router.delete('/:id', influencerController.deleteInfluencer);

module.exports = router;