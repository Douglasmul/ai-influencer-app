/**
 * Models index file
 * Exports all data models for easy importing
 * Enhanced with User model and relationships
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 * 
 * TODO: When implementing with a database (e.g., MongoDB with Mongoose):
 * - Replace in-memory storage with actual database models
 * - Add database connection initialization
 * - Implement data validation and relationships
 */

const Influencer = require('./Influencer');
const User = require('./User');

// TODO: Add more models as the application grows
// const Post = require('./Post');
// const Campaign = require('./Campaign');
// const Analytics = require('./Analytics');

module.exports = {
  Influencer,
  User
  // Post,
  // Campaign,
  // Analytics
};