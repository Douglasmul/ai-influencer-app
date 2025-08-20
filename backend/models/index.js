/**
 * Models index file
 * Exports all data models for easy importing
 * 
 * TODO: When implementing with a database (e.g., MongoDB with Mongoose):
 * - Replace in-memory storage with actual database models
 * - Add database connection initialization
 * - Implement data validation and relationships
 */

const Influencer = require('./Influencer');

// TODO: Add more models as the application grows
// const Post = require('./Post');
// const User = require('./User');
// const Campaign = require('./Campaign');

module.exports = {
  Influencer
  // Post,
  // User,
  // Campaign
};