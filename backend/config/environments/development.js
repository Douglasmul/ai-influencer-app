/**
 * Development Environment Configuration
 * Configuration specific to development environment
 */

module.exports = {
  server: {
    port: process.env.PORT || 5000,
    env: 'development'
  },
  
  database: {
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/ai-influencer-app-dev',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    }
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'dev-secret-key-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    refreshExpiresIn: '7d'
  },

  security: {
    saltRounds: 10,
    maxLoginAttempts: 5,
    lockoutTime: 15 * 60 * 1000, // 15 minutes
  },

  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // Generous for development
    message: {
      error: 'Too many requests from this IP, please try again later.'
    }
  },

  cors: {
    origin: ['http://localhost:3000', 'http://localhost:8080'],
    credentials: true,
    optionsSuccessStatus: 200
  },

  logging: {
    level: 'debug',
    console: true,
    file: true,
    format: 'combined'
  },

  apis: {
    openai: {
      key: process.env.OPENAI_API_KEY || null,
      model: 'gpt-3.5-turbo',
      maxTokens: 1000
    },
    socialMedia: {
      key: process.env.SOCIAL_MEDIA_API_KEY || null,
      timeout: 30000
    }
  },

  cache: {
    ttl: 300, // 5 minutes
    checkPeriod: 120,
    maxKeys: 1000
  }
};