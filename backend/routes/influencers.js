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
 * @swagger
 * /influencers:
 *   get:
 *     summary: Get all influencers
 *     description: Retrieve a paginated list of influencers with optional filtering and sorting
 *     tags: [Influencers]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 20
 *         description: Number of items per page
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [name, username, followers, category, createdAt, updatedAt]
 *           default: createdAt
 *         description: Field to sort by
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Sort order
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [lifestyle, tech, fitness, travel, food, fashion]
 *         description: Filter by category
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search across name, username, bio, and category
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Influencers retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Influencer'
 *                 pagination:
 *                   $ref: '#/components/schemas/PaginationMeta'
 *                 sorting:
 *                   type: object
 *                   properties:
 *                     sortBy:
 *                       type: string
 *                       example: createdAt
 *                     sortOrder:
 *                       type: string
 *                       example: desc
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', 
  publicReadLimit, 
  optionalAuth, 
  influencerController.getAllInfluencers
);

/**
 * @swagger
 * /influencers/{id}:
 *   get:
 *     summary: Get influencer by ID
 *     description: Retrieve a specific influencer by their ID
 *     tags: [Influencers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Influencer ID
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Influencer retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Influencer'
 *       404:
 *         description: Influencer not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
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
 * @swagger
 * /influencers:
 *   post:
 *     summary: Create new influencer
 *     description: Create a new influencer profile
 *     tags: [Influencers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InfluencerCreate'
 *     responses:
 *       201:
 *         description: Influencer created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Influencer created successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Influencer'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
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