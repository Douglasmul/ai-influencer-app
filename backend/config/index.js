/**
 * Application Configuration
 * Central configuration file for the AI Influencer App backend
 * Dynamically loads environment-specific configurations
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

require('dotenv').config();

const path = require('path');

/**
 * Load environment-specific configuration
 * @returns {Object} Configuration object for current environment
 */
function loadConfig() {
  const env = process.env.NODE_ENV || 'development';
  
  try {
    const envConfig = require(path.join(__dirname, 'environments', `${env}.js`));
    
    // Validate required configuration
    validateConfig(envConfig);
    
    return {
      ...envConfig,
      // Add common configuration that applies to all environments
      app: {
        name: 'AI Influencer App Backend',
        version: '1.0.0',
        description: 'Backend API for AI Influencer App',
        author: 'AI Influencer Team'
      },
      pagination: {
        defaultLimit: 20,
        maxLimit: 100
      },
      upload: {
        maxFileSize: 10 * 1024 * 1024, // 10MB
        allowedTypes: ['image/jpeg', 'image/png', 'image/webp']
      }
    };
  } catch (error) {
    console.error(`❌ Failed to load configuration for environment: ${env}`);
    console.error('Available environments: development, production, test');
    throw error;
  }
}

/**
 * Validate critical configuration values
 * @param {Object} config - Configuration object to validate
 */
function validateConfig(config) {
  const required = ['server', 'database', 'jwt'];
  
  for (const key of required) {
    if (!config[key]) {
      throw new Error(`Missing required configuration section: ${key}`);
    }
  }

  // Validate JWT secret in production
  if (config.server.env === 'production' && (!config.jwt.secret || config.jwt.secret.includes('fallback'))) {
    throw new Error('JWT_SECRET environment variable is required in production');
  }

  // Validate database URL
  if (!config.database.url) {
    throw new Error('Database URL is required');
  }
}

module.exports = loadConfig();