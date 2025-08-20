# AI Influencer App Backend

A comprehensive Node.js/Express backend API for the AI Influencer App, built with best practices for scalability, maintainability, and security.

## 🚀 Features

- **RESTful API** with comprehensive CRUD operations
- **Express.js** server with production-ready middleware
- **Centralized error handling** with custom error classes
- **Request validation** using Joi schemas
- **Security headers** with Helmet.js
- **CORS support** for cross-origin requests
- **Logging** with Morgan (configurable for different environments)
- **Testing** with Jest and Supertest
- **Code quality** tools (ESLint, Prettier)
- **Environment configuration** management
- **Async/await** patterns with proper error handling

## 📁 Project Structure

```
backend/
├── config/                 # Configuration files
│   └── index.js            # Central configuration
├── controllers/            # Business logic handlers
│   ├── index.js           # Controllers export
│   └── influencerController.js
├── middleware/             # Custom middleware
│   ├── index.js           # Middleware export
│   ├── errorHandler.js    # Error handling middleware
│   └── validation.js      # Request validation middleware
├── models/                 # Data models (with DB placeholders)
│   ├── index.js           # Models export
│   └── Influencer.js      # Influencer model
├── routes/                 # API routes
│   ├── index.js           # Routes export
│   └── influencers.js     # Influencer routes
├── tests/                  # Test files
│   └── influencer.test.js # Influencer API tests
├── utils/                  # Utility functions
│   ├── index.js           # Utils export
│   └── helpers.js         # Helper functions
├── .env.example           # Environment variables template
├── .eslintrc.json         # ESLint configuration
├── .prettierrc            # Prettier configuration
├── index.js               # Application entry point
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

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

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env file with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:5000` by default.

## 🔧 Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run the test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint for code quality checks
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 🌐 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Influencers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/influencers` | Get all influencers |
| GET | `/influencers/:id` | Get influencer by ID |
| POST | `/influencers` | Create new influencer |
| PUT | `/influencers/:id` | Update influencer |
| DELETE | `/influencers/:id` | Delete influencer |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | API health status |

## 📝 API Examples

### Get All Influencers
```http
GET /api/influencers
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "1",
      "name": "AI Sarah",
      "username": "ai_sarah_tech",
      "email": "sarah@example.com",
      "bio": "AI-powered tech influencer sharing the latest in technology trends",
      "category": "tech",
      "aiPersonality": {
        "tone": "professional",
        "topics": ["artificial intelligence", "machine learning"],
        "postingFrequency": "daily"
      },
      "socialAccounts": [
        {
          "platform": "instagram",
          "handle": "@ai_sarah_tech",
          "connected": true
        }
      ],
      "metrics": {
        "totalPosts": 245,
        "avgEngagement": 7.8,
        "lastPost": "2024-01-15T00:00:00.000Z"
      },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-15T00:00:00.000Z"
    }
  ]
}
```

### Create New Influencer
```http
POST /api/influencers
Content-Type: application/json

{
  "name": "AI Tech Guru",
  "username": "ai_tech_guru",
  "email": "guru@example.com",
  "bio": "Sharing the latest in AI and technology",
  "category": "tech",
  "aiPersonality": {
    "tone": "professional",
    "topics": ["AI", "machine learning", "tech trends"],
    "postingFrequency": "daily"
  },
  "socialAccounts": [
    {
      "platform": "twitter",
      "handle": "@ai_tech_guru",
      "connected": true
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Influencer created successfully",
  "data": {
    "id": "1642345678901",
    "name": "AI Tech Guru",
    "username": "ai_tech_guru",
    // ... other fields
  }
}
```

### Update Influencer
```http
PUT /api/influencers/1
Content-Type: application/json

{
  "bio": "Updated bio for the influencer",
  "followers": 20000
}
```

### Delete Influencer
```http
DELETE /api/influencers/1
```

**Response:**
```json
{
  "success": true,
  "message": "Influencer deleted successfully",
  "data": {}
}
```

## 🏗️ Architecture

### Middleware Stack
1. **Helmet** - Security headers
2. **CORS** - Cross-origin resource sharing
3. **Body Parser** - JSON and URL-encoded parsing
4. **Morgan** - HTTP request logging
5. **Custom Routes** - API endpoint handlers
6. **404 Handler** - Not found middleware
7. **Error Handler** - Centralized error handling

### Error Handling
The application uses a centralized error handling approach:
- Custom `AppError` class for operational errors
- Global error handler middleware
- Async wrapper for route handlers
- Proper HTTP status codes and error messages

### Validation
Request validation is handled using Joi schemas:
- Input sanitization and validation
- Custom error messages
- Type checking and constraints

### Data Layer
Currently uses in-memory storage for demonstration. Ready for database integration:
- Model structure prepared for MongoDB/Mongoose
- Commented schemas in model files
- Database configuration placeholders

## 🧪 Testing

The project includes comprehensive test coverage:

### Running Tests
```bash
npm test                # Run all tests
npm run test:watch     # Run tests in watch mode
```

### Test Structure
- API endpoint testing with Supertest
- Unit tests for controllers
- Error scenario testing
- Validation testing

### Example Test Output
```
Influencer Controller
  ✓ should get all influencers
  ✓ should get a single influencer by ID
  ✓ should create a new influencer with valid data
  ✓ should return 400 for missing required fields
```

## 🔒 Security

Security measures implemented:
- **Helmet.js** for security headers
- **Input validation** with Joi schemas
- **CORS** configuration
- **Error message sanitization**
- **Environment variable protection**

## ⚙️ Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
NODE_ENV=development
PORT=5000
CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=info

# Database (when implemented)
# DATABASE_URL=mongodb://localhost:27017/ai-influencer-app

# JWT (when auth is implemented)
# JWT_SECRET=your-super-secret-jwt-key
# JWT_EXPIRES_IN=24h

# External APIs (when integrated)
# OPENAI_API_KEY=your-openai-api-key
```

### Configuration Management
- Centralized config in `config/index.js`
- Environment-specific settings
- Validation and defaults

## 🚧 Future Enhancements

### Database Integration
- [ ] Add MongoDB with Mongoose
- [ ] Implement database connection
- [ ] Add data persistence
- [ ] Create migration scripts

### Authentication & Authorization
- [ ] JWT-based authentication
- [ ] Role-based access control
- [ ] Protected routes
- [ ] User management

### Advanced Features
- [ ] Rate limiting
- [ ] API documentation with Swagger
- [ ] Caching with Redis
- [ ] Background job processing
- [ ] File upload handling
- [ ] Social media API integration
- [ ] AI content generation

### Monitoring & Logging
- [ ] Structured logging with Winston
- [ ] Application monitoring
- [ ] Performance metrics
- [ ] Health checks

## 📚 Code Quality

### ESLint Rules
- Standard JavaScript style guide
- Error prevention rules
- Code consistency enforcement

### Prettier Configuration
- Consistent code formatting
- Automatic formatting on save
- Team collaboration friendly

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and linting (`npm test && npm run lint`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the test files for usage examples

---

**Happy coding! 🎉**