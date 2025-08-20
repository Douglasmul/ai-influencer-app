/**
 * Application Configuration
 * Central configuration file for the AI Influencer App backend
 */

require('dotenv').config();

const config = {
  // Server Configuration
  server: {
    port: process.env.PORT || 5000,
    env: process.env.NODE_ENV || 'development'
  },

  // Database Configuration (placeholder for future implementation)
  database: {
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/ai-influencer-app',
    options: {
      // Add database connection options here
    }
  },

  // JWT Configuration (placeholder for future auth implementation)
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  },

  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info'
  },

  // External API Configuration (placeholder)
  apis: {
    openai: {
      key: process.env.OPENAI_API_KEY || null
    },
    socialMedia: {
      key: process.env.SOCIAL_MEDIA_API_KEY || null
    }
  }
};

module.exports = config;