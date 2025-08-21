/**
 * AI Influencer App Backend
 * Main entry point for the Express server
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Import configurations and utilities
const config = require('./config');
const { errorHandler, notFound } = require('./middleware');
const routes = require('./routes');

// Create Express application
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors(config.cors));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
if (config.server.env === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Root route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to AI Influencer App Backend API',
    version: '1.0.0',
    environment: config.server.env,
    documentation: '/api'
  });
});

// API routes
app.use('/api', routes);

// Swagger documentation (only in development and test environments)
if (config.server.env !== 'production') {
  try {
    const { swaggerSpec, swaggerUi, swaggerUiOptions } = require('./docs/swagger');
    
    // Swagger JSON endpoint
    app.get('/api/docs/swagger.json', (req, res) => {
      res.setHeader('Content-Type', 'application/json');
      res.send(swaggerSpec);
    });
    
    // Swagger UI
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
    
    console.log(`📖 Swagger documentation will be available at http://localhost:${config.server.port}/api/docs`);
  } catch (error) {
    console.warn('⚠️  Swagger documentation could not be loaded:', error.message);
  }
}

// 404 handler for undefined routes
app.use(notFound);

// Global error handling middleware
app.use(errorHandler);

// Start server
const PORT = config.server.port;
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running in ${config.server.env} mode on port ${PORT}`);
  console.log(`📚 API documentation available at http://localhost:${PORT}/api`);
  console.log(`🏥 Health check available at http://localhost:${PORT}/api/health`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, _promise) => {
  console.log(`❌ Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log(`❌ Uncaught Exception: ${err.message}`);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('💤 Process terminated');
  });
});

module.exports = app;