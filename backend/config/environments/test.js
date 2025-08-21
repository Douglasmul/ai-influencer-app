/**
 * Test Environment Configuration
 * Configuration specific to test environment
 */

module.exports = {
  server: {
    port: process.env.PORT || 5000,
    env: 'test'
  },
  
  database: {
    url: process.env.TEST_DATABASE_URL || 'mongodb://localhost:27017/ai-influencer-app-test',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 2000,
      socketTimeoutMS: 10000,
    }
  },

  jwt: {
    secret: 'test-secret-key',
    expiresIn: '1h',
    refreshExpiresIn: '2h'
  },

  security: {
    saltRounds: 4, // Faster for tests
    maxLoginAttempts: 10,
    lockoutTime: 5 * 60 * 1000, // 5 minutes
  },

  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 10000, // Very generous for tests
    message: {
      error: 'Rate limit exceeded in test'
    }
  },

  cors: {
    origin: true,
    credentials: true,
    optionsSuccessStatus: 200
  },

  logging: {
    level: 'error', // Minimal logging in tests
    console: false,
    file: false,
    format: 'dev'
  },

  apis: {
    openai: {
      key: 'test-key',
      model: 'gpt-3.5-turbo',
      maxTokens: 100
    },
    socialMedia: {
      key: 'test-key',
      timeout: 5000
    }
  },

  cache: {
    ttl: 10, // Very short for tests
    checkPeriod: 5,
    maxKeys: 100
  }
};