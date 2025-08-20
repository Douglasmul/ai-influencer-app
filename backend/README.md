# AI Influencer App - Backend

This is the backend API server for the AI Influencer App, built with Express.js and Node.js.

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file (optional):
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   Or start in production mode:
   ```bash
   npm start
   ```

The server will start on `http://localhost:5000` by default.

## 📚 Available Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server with auto-reload (requires nodemon)
- `npm test` - Run tests (placeholder for future implementation)

## 🔗 API Endpoints

### Health Check
- **GET** `/api/health` - Server health status
- **Response**: `{ "status": "OK", "message": "Server is running", "timestamp": "..." }`

### Main Routes
- **GET** `/` - API information and status
- **GET** `/api/influencers` - Influencer management (placeholder)
- **GET** `/api/content` - Content generation (placeholder)

## 🏗️ Project Structure

```
backend/
├── controllers/     # Business logic handlers
├── middleware/      # Custom middleware functions
├── models/          # Database schemas (future)
├── routes/          # API route definitions
├── index.js         # Main server entry point
├── server.js        # Alternative server entry point
└── package.json     # Dependencies and scripts
```

## 🔧 Configuration

The server can be configured using environment variables:

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (development/production)

## 🚀 Next Steps

This is a minimal starter setup. Future development will include:

- Database integration (MongoDB planned)
- Authentication middleware
- AI service integrations
- Comprehensive API documentation
- Testing framework setup

## 🤝 Contributing

When adding new features:

1. Create new routes in the `routes/` directory
2. Add business logic in `controllers/`
3. Update this README with new endpoints
4. Ensure proper error handling and validation

## 📞 Support

For questions about the backend setup, please refer to the main project README or create an issue in the repository.