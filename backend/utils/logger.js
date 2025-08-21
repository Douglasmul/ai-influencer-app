/**
 * Advanced Logging Configuration
 * Winston-based logging with file rotation and multiple transports
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const winston = require('winston');
const DailyRotateFile = require('winston-daily-rotate-file');
const path = require('path');
const config = require('../config');

/**
 * Custom log format for structured logging
 */
const customFormat = winston.format.combine(
  winston.format.timestamp({
    format: 'YYYY-MM-DD HH:mm:ss'
  }),
  winston.format.errors({ stack: true }),
  winston.format.json(),
  winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
    let log = `${timestamp} [${level.toUpperCase()}]: ${message}`;
    
    // Add stack trace for errors
    if (stack) {
      log += `\n${stack}`;
    }
    
    // Add metadata if present
    if (Object.keys(meta).length > 0) {
      log += `\n${JSON.stringify(meta, null, 2)}`;
    }
    
    return log;
  })
);

/**
 * Create transport configurations based on environment
 */
const transports = [];

// Console transport (development only)
if (config.logging.console) {
  transports.push(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  );
}

// File transports (if enabled)
if (config.logging.file) {
  // Combined logs (all levels)
  transports.push(
    new DailyRotateFile({
      filename: path.join(__dirname, '../logs/combined-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d',
      format: customFormat,
      level: config.logging.level
    })
  );

  // Error logs only
  transports.push(
    new DailyRotateFile({
      filename: path.join(__dirname, '../logs/error-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '30d',
      format: customFormat,
      level: 'error'
    })
  );

  // HTTP access logs
  transports.push(
    new DailyRotateFile({
      filename: path.join(__dirname, '../logs/access-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '50m',
      maxFiles: '7d',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, message }) => `${timestamp} ${message}`)
      )
    })
  );
}

/**
 * Create Winston logger instance
 */
const logger = winston.createLogger({
  level: config.logging.level,
  format: customFormat,
  defaultMeta: { 
    service: config.app.name,
    version: config.app.version 
  },
  transports,
  exitOnError: false
});

/**
 * Create stream for Morgan HTTP logging
 */
logger.stream = {
  write: (message) => {
    // Remove trailing newline and log as info
    logger.info(message.trim(), { type: 'http' });
  }
};

/**
 * Enhanced logging methods with context
 */
logger.logRequest = (req, message = 'Request received') => {
  logger.info(message, {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    requestId: req.id
  });
};

logger.logError = (error, req = null, additionalInfo = {}) => {
  const logData = {
    error: error.message,
    stack: error.stack,
    ...additionalInfo
  };

  if (req) {
    logData.method = req.method;
    logData.url = req.originalUrl;
    logData.ip = req.ip;
    logData.requestId = req.id;
  }

  logger.error('Application error', logData);
};

logger.logAuth = (action, user, req = null, success = true) => {
  const logData = {
    action,
    user: user ? { id: user.id, username: user.username } : null,
    success,
    timestamp: new Date().toISOString()
  };

  if (req) {
    logData.ip = req.ip;
    logData.userAgent = req.get('User-Agent');
  }

  if (success) {
    logger.info(`Auth: ${action}`, logData);
  } else {
    logger.warn(`Auth failed: ${action}`, logData);
  }
};

logger.logPerformance = (operation, duration, additionalData = {}) => {
  logger.info(`Performance: ${operation}`, {
    duration: `${duration}ms`,
    ...additionalData
  });
};

// Handle uncaught exceptions and unhandled rejections
if (config.server.env !== 'test') {
  logger.exceptions.handle(
    new winston.transports.File({ 
      filename: path.join(__dirname, '../logs/exceptions.log'),
      format: customFormat
    })
  );

  logger.rejections.handle(
    new winston.transports.File({ 
      filename: path.join(__dirname, '../logs/rejections.log'),
      format: customFormat
    })
  );
}

module.exports = logger;