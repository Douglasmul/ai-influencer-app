/**
 * Swagger/OpenAPI Configuration
 * Generates comprehensive API documentation
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const config = require('../config');

/**
 * Swagger definition object
 */
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'AI Influencer App API',
    version: '1.0.0',
    description: `
      A comprehensive backend API for AI Influencer management application.
      
      ## Features
      - 🔐 JWT Authentication & Authorization
      - 👥 User Management with Role-Based Access
      - 🎭 Influencer Profile Management
      - 📊 Advanced Analytics & Reporting
      - 🔍 Search, Filtering & Pagination
      - 🛡️ Security & Rate Limiting
      - 📝 Comprehensive Input Validation
      
      ## Authentication
      Most endpoints require authentication. Include the JWT token in the Authorization header:
      \`Authorization: Bearer <your-jwt-token>\`
      
      ## Rate Limiting
      API requests are rate-limited to prevent abuse:
      - General requests: 100/15min (production), 1000/15min (development)
      - Authentication: 5/15min
      - Password reset: 3/hour
      - Write operations: 20/15min (production), 100/15min (development)
      
      ## Pagination
      List endpoints support pagination with query parameters:
      - \`page\`: Page number (default: 1)
      - \`limit\`: Items per page (default: 20, max: 100)
      - \`sortBy\`: Field to sort by
      - \`sortOrder\`: Sort direction (asc/desc)
      
      ## Filtering & Search
      List endpoints support filtering and search:
      - \`search\`: Search across multiple fields
      - Field-specific filters (e.g., \`category=tech\`)
      - Range filters (e.g., \`followers[gte]=1000\`)
    `,
    contact: {
      name: 'AI Influencer Team',
      email: 'support@ai-influencer-app.com'
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT'
    }
  },
  servers: [
    {
      url: `http://localhost:${config.server.port}/api`,
      description: 'Development server'
    },
    {
      url: 'https://api.ai-influencer-app.com/api',
      description: 'Production server'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'JWT Authorization header using the Bearer scheme'
      }
    },
    schemas: {
      // Common schemas
      SuccessResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          message: {
            type: 'string',
            example: 'Operation completed successfully'
          }
        }
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: false
          },
          error: {
            type: 'object',
            properties: {
              message: {
                type: 'string',
                example: 'An error occurred'
              },
              type: {
                type: 'string',
                example: 'validation'
              }
            }
          },
          timestamp: {
            type: 'string',
            format: 'date-time'
          },
          path: {
            type: 'string',
            example: '/api/influencers'
          },
          method: {
            type: 'string',
            example: 'POST'
          }
        }
      },
      PaginationMeta: {
        type: 'object',
        properties: {
          page: {
            type: 'integer',
            example: 1
          },
          limit: {
            type: 'integer',
            example: 20
          },
          total: {
            type: 'integer',
            example: 150
          },
          totalPages: {
            type: 'integer',
            example: 8
          },
          hasNext: {
            type: 'boolean',
            example: true
          },
          hasPrev: {
            type: 'boolean',
            example: false
          },
          nextPage: {
            type: 'integer',
            example: 2
          }
        }
      },
      
      // User schemas
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            example: '1'
          },
          username: {
            type: 'string',
            example: 'johndoe'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'john@example.com'
          },
          firstName: {
            type: 'string',
            example: 'John'
          },
          lastName: {
            type: 'string',
            example: 'Doe'
          },
          avatar: {
            type: 'string',
            format: 'uri',
            example: 'https://via.placeholder.com/150'
          },
          role: {
            type: 'string',
            enum: ['user', 'admin', 'moderator'],
            example: 'user'
          },
          isActive: {
            type: 'boolean',
            example: true
          },
          isVerified: {
            type: 'boolean',
            example: true
          },
          preferences: {
            $ref: '#/components/schemas/UserPreferences'
          },
          influencers: {
            type: 'array',
            items: {
              type: 'string'
            },
            example: ['1', '2']
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          },
          lastLogin: {
            type: 'string',
            format: 'date-time'
          }
        }
      },
      UserPreferences: {
        type: 'object',
        properties: {
          notifications: {
            type: 'boolean',
            example: true
          },
          theme: {
            type: 'string',
            enum: ['light', 'dark'],
            example: 'light'
          },
          language: {
            type: 'string',
            example: 'en'
          }
        }
      },
      UserRegistration: {
        type: 'object',
        required: ['username', 'email', 'password', 'firstName', 'lastName'],
        properties: {
          username: {
            type: 'string',
            minLength: 3,
            maxLength: 30,
            pattern: '^[a-zA-Z0-9]+$',
            example: 'johndoe'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'john@example.com'
          },
          password: {
            type: 'string',
            minLength: 6,
            maxLength: 128,
            pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)',
            example: 'Password123'
          },
          firstName: {
            type: 'string',
            minLength: 1,
            maxLength: 50,
            example: 'John'
          },
          lastName: {
            type: 'string',
            minLength: 1,
            maxLength: 50,
            example: 'Doe'
          },
          avatar: {
            type: 'string',
            format: 'uri',
            example: 'https://via.placeholder.com/150'
          }
        }
      },
      UserLogin: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: {
            type: 'string',
            format: 'email',
            example: 'john@example.com'
          },
          password: {
            type: 'string',
            example: 'Password123'
          }
        }
      },
      
      // Influencer schemas
      Influencer: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            example: '1'
          },
          name: {
            type: 'string',
            example: 'AI Sarah Tech'
          },
          username: {
            type: 'string',
            example: 'aisarahtech'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'sarah@example.com'
          },
          bio: {
            type: 'string',
            example: 'AI-powered tech influencer sharing the latest in technology trends'
          },
          avatar: {
            type: 'string',
            format: 'uri',
            example: 'https://via.placeholder.com/150'
          },
          followers: {
            type: 'integer',
            example: 15000
          },
          category: {
            type: 'string',
            enum: ['lifestyle', 'tech', 'fitness', 'travel', 'food', 'fashion'],
            example: 'tech'
          },
          aiPersonality: {
            $ref: '#/components/schemas/AIPersonality'
          },
          socialAccounts: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/SocialAccount'
            }
          },
          metrics: {
            $ref: '#/components/schemas/InfluencerMetrics'
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          }
        }
      },
      AIPersonality: {
        type: 'object',
        properties: {
          tone: {
            type: 'string',
            enum: ['professional', 'casual', 'humorous', 'inspirational'],
            example: 'professional'
          },
          topics: {
            type: 'array',
            items: {
              type: 'string'
            },
            example: ['artificial intelligence', 'machine learning', 'web development']
          },
          postingFrequency: {
            type: 'string',
            enum: ['daily', 'weekly', 'bi-weekly'],
            example: 'daily'
          }
        }
      },
      SocialAccount: {
        type: 'object',
        properties: {
          platform: {
            type: 'string',
            enum: ['instagram', 'twitter', 'facebook', 'linkedin', 'tiktok', 'youtube'],
            example: 'instagram'
          },
          handle: {
            type: 'string',
            example: '@ai_sarah_tech'
          },
          connected: {
            type: 'boolean',
            example: true
          }
        }
      },
      InfluencerMetrics: {
        type: 'object',
        properties: {
          totalPosts: {
            type: 'integer',
            example: 245
          },
          avgEngagement: {
            type: 'number',
            example: 7.8
          },
          lastPost: {
            type: 'string',
            format: 'date-time'
          }
        }
      },
      InfluencerCreate: {
        type: 'object',
        required: ['name', 'username', 'email', 'category', 'aiPersonality'],
        properties: {
          name: {
            type: 'string',
            minLength: 2,
            maxLength: 100,
            example: 'AI Sarah Tech'
          },
          username: {
            type: 'string',
            minLength: 3,
            maxLength: 30,
            pattern: '^[a-zA-Z0-9]+$',
            example: 'aisarahtech'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'sarah@example.com'
          },
          bio: {
            type: 'string',
            maxLength: 500,
            example: 'AI-powered tech influencer sharing the latest in technology trends'
          },
          avatar: {
            type: 'string',
            format: 'uri',
            example: 'https://via.placeholder.com/150'
          },
          category: {
            type: 'string',
            enum: ['lifestyle', 'tech', 'fitness', 'travel', 'food', 'fashion'],
            example: 'tech'
          },
          aiPersonality: {
            $ref: '#/components/schemas/AIPersonality'
          },
          socialAccounts: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/SocialAccount'
            }
          }
        }
      },
      
      // Category schema
      Category: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            example: 'tech'
          },
          description: {
            type: 'string',
            example: 'Technology and software development content'
          },
          count: {
            type: 'integer',
            example: 15
          }
        }
      },
      
      // Analytics schemas
      AnalyticsDashboard: {
        type: 'object',
        properties: {
          stats: {
            type: 'object',
            properties: {
              users: {
                type: 'object',
                properties: {
                  total: { type: 'integer', example: 150 },
                  active: { type: 'integer', example: 120 },
                  verified: { type: 'integer', example: 80 },
                  new_this_month: { type: 'integer', example: 15 }
                }
              },
              influencers: {
                type: 'object',
                properties: {
                  total: { type: 'integer', example: 50 },
                  active: { type: 'integer', example: 45 },
                  average_followers: { type: 'integer', example: 12500 }
                }
              }
            }
          },
          charts: {
            type: 'object',
            properties: {
              userGrowth: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    date: { type: 'string', example: '2024-01-15' },
                    newUsers: { type: 'integer', example: 25 },
                    totalUsers: { type: 'integer', example: 150 }
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  tags: [
    {
      name: 'Authentication',
      description: 'User authentication and account management'
    },
    {
      name: 'Influencers',
      description: 'Influencer profile management and operations'
    },
    {
      name: 'Analytics',
      description: 'Analytics and reporting endpoints'
    },
    {
      name: 'System',
      description: 'System health and information endpoints'
    }
  ]
};

/**
 * Swagger options
 */
const swaggerOptions = {
  definition: swaggerDefinition,
  apis: [
    './routes/*.js',
    './controllers/**/*.js',
    './models/*.js'
  ]
};

/**
 * Generate Swagger specification
 */
const swaggerSpec = swaggerJSDoc(swaggerOptions);

/**
 * Swagger UI options
 */
const swaggerUiOptions = {
  explorer: true,
  swaggerOptions: {
    docExpansion: 'none',
    filter: true,
    showRequestDuration: true,
    syntaxHighlight: {
      activate: true,
      theme: 'monokai'
    }
  },
  customCss: `
    .swagger-ui .topbar { display: none; }
    .swagger-ui .info { margin: 20px 0; }
    .swagger-ui .scheme-container { background: #fafafa; }
  `,
  customSiteTitle: 'AI Influencer App API Documentation'
};

module.exports = {
  swaggerSpec,
  swaggerUi,
  swaggerUiOptions
};