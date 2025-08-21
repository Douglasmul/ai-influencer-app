/**
 * Production Environment Configuration
 * Configuration specific to production environment
 */

module.exports = {
  server: {
    port: process.env.PORT || 8080,
    env: 'production'
  },
  
  database: {
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/ai-influencer-app',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 20,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      w: 'majority'
    }
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    refreshExpiresIn: '24h'
  },

  security: {
    saltRounds: 12,
    maxLoginAttempts: 3,
    lockoutTime: 30 * 60 * 1000, // 30 minutes
  },

  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Strict for production
    message: {
      error: 'Too many requests from this IP, please try again later.',
      retryAfter: '15 minutes'
    }
  },

  cors: {
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : false,
    credentials: true,
    optionsSuccessStatus: 200
  },

  logging: {
    level: 'info',
    console: false,
    file: true,
    format: 'combined'
  },

  apis: {
    openai: {
      key: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || 'gpt-4',
      maxTokens: 2000
    },
    socialMedia: {
      key: process.env.SOCIAL_MEDIA_API_KEY,
      timeout: 10000
    }
  },

  cache: {
    ttl: 3600, // 1 hour
    checkPeriod: 600,
    maxKeys: 10000
  }
};