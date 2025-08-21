# AI Influencer App Backend

A comprehensive, enterprise-grade backend API for AI Influencer management application built with Node.js, Express, and advanced architectural patterns.

## 🚀 Features

### Core Features
- **RESTful API** with comprehensive CRUD operations and advanced querying
- **JWT Authentication & Authorization** with role-based access control
- **User Management** with secure registration, login, and profile management
- **Influencer Management** with comprehensive profile creation and management
- **Advanced Analytics** with real-time metrics, dashboards, and reporting
- **Search & Filtering** with pagination, sorting, and multi-field search
- **Security** with rate limiting, input validation, and security headers

### Advanced Features
- **Dependency Injection** container for service management
- **Environment Configuration** for development, production, and test environments
- **Advanced Logging** with Winston (file rotation, structured logging)
- **Comprehensive Error Handling** with custom error classes and global handling
- **Input Validation** with Joi schemas and custom validation middleware
- **Rate Limiting** with configurable limits for different endpoint types
- **API Documentation** with OpenAPI/Swagger specification
- **Pagination & Filtering** utilities with advanced query processing

### Security Features
- **Password Hashing** with bcrypt and configurable salt rounds
- **JWT Token Management** with access and refresh tokens
- **Account Lockout** protection against brute force attacks
- **Request Rate Limiting** with IP-based tracking
- **Security Headers** with Helmet.js
- **Input Sanitization** and validation at multiple layers

## 🏗️ Architecture

### Project Structure
```
backend/
├── config/                     # Configuration management
│   ├── environments/           # Environment-specific configs
│   │   ├── development.js     # Development settings
│   │   ├── production.js      # Production settings
│   │   └── test.js           # Test settings
│   └── index.js              # Main configuration loader
├── controllers/               # Business logic handlers
│   ├── auth/                 # Authentication controllers
│   │   └── authController.js # User auth, registration, profile
│   ├── analytics/            # Analytics controllers
│   │   └── analyticsController.js # Metrics, dashboards, reporting
│   └── influencerController.js # Influencer CRUD operations
├── middleware/               # Custom middleware
│   ├── auth/                # Authentication middleware
│   │   └── jwt.js          # JWT verification, authorization
│   ├── security/           # Security middleware
│   │   └── rateLimiting.js # Rate limiting configurations
│   └── errorHandler.js     # Centralized error handling
├── models/                 # Data models
│   ├── User.js            # User model with relationships
│   ├── Influencer.js      # Influencer model
│   └── index.js          # Models export
├── routes/                # API route definitions
│   ├── auth.js           # Authentication routes
│   ├── analytics.js      # Analytics routes
│   ├── influencers.js    # Influencer routes
│   └── index.js         # Main router
├── services/             # Business services
│   └── container.js     # Dependency injection container
├── utils/               # Utility functions
│   ├── logger.js       # Advanced logging with Winston
│   └── pagination.js   # Pagination, filtering, sorting utilities
├── docs/               # Documentation
│   └── swagger.js     # OpenAPI/Swagger configuration
├── tests/             # Test files
│   └── influencer.test.js # API endpoint tests
└── logs/             # Log files (auto-generated)
```

### Design Patterns
- **Dependency Injection** for service management and testing
- **Service Layer Pattern** for business logic separation
- **Factory Pattern** for middleware and service creation
- **Middleware Pattern** for request processing pipeline
- **Repository Pattern** (prepared for database integration)

### Middleware Stack
1. **Security Headers** (Helmet.js)
2. **CORS** with configurable origins
3. **Rate Limiting** with multiple policies
4. **Body Parsing** (JSON, URL-encoded)
5. **Request Logging** with Morgan and Winston
6. **Authentication** (JWT verification)
7. **Authorization** (role-based access control)
8. **Validation** (Joi schema validation)
9. **Route Handlers** (controller methods)
10. **Error Handling** (centralized error processing)

## 🌐 API Endpoints

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | User login | No |
| POST | `/api/auth/refresh` | Refresh access token | No |
| GET | `/api/auth/me` | Get current user profile | Yes |
| PUT | `/api/auth/me` | Update user profile | Yes |
| PUT | `/api/auth/change-password` | Change password | Yes |
| POST | `/api/auth/logout` | Logout user | Yes |
| POST | `/api/auth/forgot-password` | Request password reset | No |

### Influencer Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/influencers` | Get all influencers (paginated) | No |
| GET | `/api/influencers/search` | Search influencers | No |
| GET | `/api/influencers/categories` | Get influencer categories | No |
| GET | `/api/influencers/category/:category` | Get influencers by category | No |
| GET | `/api/influencers/:id` | Get influencer by ID | No |
| POST | `/api/influencers` | Create new influencer | Optional |
| PUT | `/api/influencers/:id` | Update influencer | Yes (Owner/Admin) |
| DELETE | `/api/influencers/:id` | Delete influencer | Yes (Owner/Admin) |

### Analytics Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/analytics/dashboard` | Get dashboard overview | Yes (Admin/Mod) |
| GET | `/api/analytics/users` | Get user analytics | Yes (Admin/Mod) |
| GET | `/api/analytics/influencers` | Get influencer analytics | Yes (Admin/Mod) |
| GET | `/api/analytics/influencers/:id` | Get specific influencer analytics | Yes (Owner/Admin) |
| GET | `/api/analytics/performance` | Get system performance metrics | Yes (Admin) |
| GET | `/api/analytics/export` | Export analytics data | Yes (Admin/Mod) |

### System Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/health` | API health check | No |
| GET | `/api` | API information | No |
| GET | `/api/docs` | API documentation (Swagger UI) | No |

## 🔧 Setup & Installation

### Prerequisites
- Node.js 16+ and npm
- Git

### Installation
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-influencer-app/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Run the application**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   
   # Testing
   npm test
   ```

### Environment Variables
```bash
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration (for future use)
DATABASE_URL=mongodb://localhost:27017/ai-influencer-app

# JWT Configuration
JWT_SECRET=your-super-secure-secret-key
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# External API Keys (optional)
OPENAI_API_KEY=your-openai-api-key
SOCIAL_MEDIA_API_KEY=your-social-media-api-key
```

## 🧪 Testing

The project includes comprehensive test coverage with Jest and Supertest.

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Categories
- **Unit Tests** - Individual function testing
- **Integration Tests** - Component interaction testing
- **API Tests** - Endpoint functionality testing
- **Validation Tests** - Input validation testing
- **Error Handling Tests** - Error scenario testing

### Test Structure
```
tests/
├── unit/               # Unit tests
├── integration/        # Integration tests
└── api/               # API endpoint tests
    └── influencer.test.js # Influencer API tests
```

## 🔒 Security

### Authentication & Authorization
- **JWT-based authentication** with access and refresh tokens
- **Role-based access control** (User, Admin, Moderator)
- **Password hashing** with bcrypt and configurable salt rounds
- **Account lockout** protection against brute force attacks

### Input Validation & Sanitization
- **Joi schema validation** for all input data
- **Custom validation middleware** with detailed error messages
- **Type checking and constraints** for all fields
- **SQL injection prevention** (ready for database integration)

### Rate Limiting
- **General API** - 100 requests/15min (production)
- **Authentication** - 5 requests/15min
- **Password reset** - 3 requests/hour
- **Write operations** - 20 requests/15min (production)

### Security Headers
- **Helmet.js** for comprehensive security headers
- **CORS** with configurable origins
- **Content Security Policy** headers
- **X-Frame-Options** and other security headers

## 📊 Analytics & Monitoring

### Dashboard Features
- **User metrics** - Registration, activity, growth trends
- **Influencer metrics** - Performance, engagement, category distribution
- **System metrics** - API usage, response times, error rates
- **Real-time data** - Live updates and trend analysis

### Logging
- **Structured logging** with Winston
- **Log rotation** with daily rotation and retention policies
- **Multiple log levels** (error, warn, info, debug)
- **Request/response logging** with Morgan integration
- **Performance logging** with operation timing

### Monitoring Endpoints
- `/api/health` - Basic health check
- `/api/analytics/performance` - System performance metrics
- `/api/analytics/dashboard` - Comprehensive dashboard data

## 📚 API Documentation

### Swagger/OpenAPI
- **Interactive documentation** at `/api/docs`
- **Complete API specification** with request/response examples
- **Authentication testing** directly in the documentation
- **Schema definitions** for all data models

### Response Formats
All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { /* response data */ },
  "pagination": { /* pagination info (for list endpoints) */ }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "type": "error_type"
  },
  "timestamp": "2024-01-15T10:30:00.000Z",
  "path": "/api/endpoint",
  "method": "POST"
}
```

## 🛠️ Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run the test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run ESLint for code quality checks
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 📈 Performance & Scalability

### Optimization Features
- **Pagination** for large datasets
- **Filtering and sorting** to reduce data transfer
- **Caching headers** for static resources
- **Compression** with gzip (ready for production)
- **Connection pooling** (ready for database integration)

### Scalability Considerations
- **Stateless design** for horizontal scaling
- **Environment-based configuration** for different deployment stages
- **Database abstraction** ready for MongoDB/PostgreSQL integration
- **Microservice architecture** preparation with service containers

## 🔮 Future Enhancements

### Database Integration
- [ ] MongoDB with Mongoose ODM
- [ ] PostgreSQL with Sequelize ORM
- [ ] Redis for caching and sessions
- [ ] Database migrations and seeding

### Advanced Features
- [ ] Real-time notifications with WebSockets
- [ ] File upload handling with cloud storage
- [ ] Background job processing with Bull/Agenda
- [ ] Email service integration
- [ ] Social media API integrations
- [ ] AI content generation features

### DevOps & Deployment
- [ ] Docker containerization
- [ ] CI/CD pipeline setup
- [ ] Health checks and monitoring
- [ ] Load balancing configuration
- [ ] SSL/TLS certificate management

### Advanced Security
- [ ] OAuth2 integration
- [ ] Two-factor authentication
- [ ] API key management
- [ ] Advanced threat detection
- [ ] Audit logging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style and patterns
- Add tests for new features
- Update documentation for any API changes
- Use conventional commit messages
- Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 👥 Authors

- **AI Influencer Team** - *Initial work*

## 🙏 Acknowledgments

- Express.js team for the excellent framework
- JWT.io for authentication standards
- Swagger/OpenAPI for documentation standards
- Winston for logging capabilities
- Jest for testing framework