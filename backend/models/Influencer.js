/**
 * Influencer Model
 * Schema definition for influencer entities
 * 
 * TODO: Implement actual database schema when DB is integrated
 * Current implementation uses in-memory storage for demonstration
 */

/**
 * Influencer schema placeholder
 * When implementing with MongoDB/Mongoose, this would be:
 * 
 * const mongoose = require('mongoose');
 * 
 * const influencerSchema = new mongoose.Schema({
 *   name: { type: String, required: true, trim: true },
 *   username: { type: String, required: true, unique: true, trim: true },
 *   email: { type: String, required: true, unique: true },
 *   bio: { type: String, maxlength: 500 },
 *   avatar: { type: String },
 *   followers: { type: Number, default: 0 },
 *   category: { type: String, enum: ['lifestyle', 'tech', 'fitness', 'travel', 'food', 'fashion'] },
 *   aiPersonality: {
 *     tone: { type: String, enum: ['professional', 'casual', 'humorous', 'inspirational'] },
 *     topics: [{ type: String }],
 *     postingFrequency: { type: String, enum: ['daily', 'weekly', 'bi-weekly'] }
 *   },
 *   socialAccounts: [{
 *     platform: { type: String, enum: ['instagram', 'twitter', 'linkedin', 'tiktok'] },
 *     handle: String,
 *     connected: { type: Boolean, default: false }
 *   }],
 *   metrics: {
 *     totalPosts: { type: Number, default: 0 },
 *     avgEngagement: { type: Number, default: 0 },
 *     lastPost: Date
 *   }
 * }, {
 *   timestamps: true
 * });
 * 
 * module.exports = mongoose.model('Influencer', influencerSchema);
 */

// Temporary in-memory storage for demonstration
let influencers = [
  {
    id: '1',
    name: 'AI Sarah',
    username: 'aisarahtech',
    email: 'sarah@example.com',
    bio: 'AI-powered tech influencer sharing the latest in technology trends',
    avatar: 'https://via.placeholder.com/150',
    followers: 15000,
    category: 'tech',
    aiPersonality: {
      tone: 'professional',
      topics: ['artificial intelligence', 'machine learning', 'web development'],
      postingFrequency: 'daily'
    },
    socialAccounts: [
      { platform: 'instagram', handle: '@ai_sarah_tech', connected: true },
      { platform: 'twitter', handle: '@ai_sarah_tech', connected: true }
    ],
    metrics: {
      totalPosts: 245,
      avgEngagement: 7.8,
      lastPost: new Date('2024-01-15')
    },
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'AI Fitness Mike',
    username: 'aifitnessmike',
    email: 'mike@example.com',
    bio: 'Your AI fitness companion for healthy lifestyle tips',
    avatar: 'https://via.placeholder.com/150',
    followers: 8500,
    category: 'fitness',
    aiPersonality: {
      tone: 'inspirational',
      topics: ['workout routines', 'nutrition', 'mental health'],
      postingFrequency: 'daily'
    },
    socialAccounts: [
      { platform: 'instagram', handle: '@ai_fitness_mike', connected: true }
    ],
    metrics: {
      totalPosts: 189,
      avgEngagement: 9.2,
      lastPost: new Date('2024-01-14')
    },
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-14')
  }
];

/**
 * Get all influencers
 * @returns {Array} Array of influencer objects
 */
const getAllInfluencers = () => {
  return influencers;
};

/**
 * Get influencer by ID
 * @param {string} id - Influencer ID
 * @returns {Object|null} Influencer object or null if not found
 */
const getInfluencerById = (id) => {
  return influencers.find(influencer => influencer.id === id) || null;
};

/**
 * Create new influencer
 * @param {Object} influencerData - Influencer data
 * @returns {Object} Created influencer object
 */
const createInfluencer = (influencerData) => {
  const newInfluencer = {
    id: Date.now().toString(),
    ...influencerData,
    followers: 0,
    metrics: {
      totalPosts: 0,
      avgEngagement: 0,
      lastPost: null
    },
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  influencers.push(newInfluencer);
  return newInfluencer;
};

/**
 * Update influencer by ID
 * @param {string} id - Influencer ID
 * @param {Object} updateData - Data to update
 * @returns {Object|null} Updated influencer object or null if not found
 */
const updateInfluencer = (id, updateData) => {
  const index = influencers.findIndex(influencer => influencer.id === id);
  if (index === -1) {
    return null;
  }
  
  influencers[index] = {
    ...influencers[index],
    ...updateData,
    updatedAt: new Date()
  };
  
  return influencers[index];
};

/**
 * Delete influencer by ID
 * @param {string} id - Influencer ID
 * @returns {boolean} True if deleted, false if not found
 */
const deleteInfluencer = (id) => {
  const index = influencers.findIndex(influencer => influencer.id === id);
  if (index === -1) {
    return false;
  }
  
  influencers.splice(index, 1);
  return true;
};

module.exports = {
  getAllInfluencers,
  getInfluencerById,
  createInfluencer,
  updateInfluencer,
  deleteInfluencer
};