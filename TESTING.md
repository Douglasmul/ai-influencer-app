# Testing Guide

## 🧪 Comprehensive Testing Instructions

This guide provides detailed instructions for testing the AI Influencer App repository.

### Prerequisites Verification

Before testing, ensure you have:
- Node.js v16+ installed (`node --version`)
- npm v6+ installed (`npm --version`)
- Git installed (`git --version`)

### Quick Test (5 minutes)

```bash
# 1. Clone repository
git clone https://github.com/Douglasmul/ai-influencer-app.git
cd ai-influencer-app

# 2. Run setup script
./setup.sh

# 3. Verify all tests pass
npm run test:all
```

### Manual Testing Steps

#### Step 1: Repository Setup
```bash
git clone https://github.com/Douglasmul/ai-influencer-app.git
cd ai-influencer-app
```

#### Step 2: Install Dependencies
```bash
npm run install:all
# OR manually:
# cd backend && npm install && cd ../frontend && npm install && cd ../mobile && npm install && cd ..
```

#### Step 3: Environment Configuration
```bash
npm run setup:env
# OR manually:
# cp backend/.env.example backend/.env
```

#### Step 4: Run All Tests
```bash
npm run test:all
```

Expected results:
- ✅ Backend: 15 tests passing
- ✅ Frontend: 3 tests passing  
- ✅ Mobile: 29 tests passing

#### Step 5: Build Verification
```bash
npm run build:all
```

Expected: Frontend builds successfully without errors.

#### Step 6: Lint Check
```bash
npm run lint:all
```

Expected: No linting errors in backend or mobile.

#### Step 7: Server Startup Tests

**Backend API (Terminal 1):**
```bash
npm run start:backend
```
Expected: Server starts on http://localhost:5000

**Frontend App (Terminal 2):**
```bash
npm run start:frontend  
```
Expected: App starts on http://localhost:3000

**Mobile App (Terminal 3):**
```bash
npm run start:mobile
```
Expected: Expo development server starts

### Individual Component Testing

#### Backend API Testing
```bash
cd backend

# Install dependencies
npm install

# Environment setup
cp .env.example .env

# Run tests
npm test

# Start development server
npm run dev

# Test API endpoints
curl http://localhost:5000/api/health
curl http://localhost:5000/api/influencers
```

#### Frontend Testing
```bash
cd frontend

# Install dependencies
npm install

# Run tests
npm test -- --watchAll=false

# Build production version
npm run build

# Start development server
npm start
```

#### Mobile Testing
```bash
cd mobile

# Install dependencies  
npm install

# Fix async storage dependency (if needed)
npm install @react-native-async-storage/async-storage@1.23.1

# Run tests
npm test -- --watchAll=false

# Type checking
npm run type-check || npx tsc --noEmit

# Start Expo server
npm start
```

### Feature Testing

#### Backend API Features
- ✅ Health check endpoint (`/api/health`)
- ✅ Influencer CRUD operations (`/api/influencers`)
- ✅ Request validation and error handling
- ✅ CORS and security middleware
- ✅ Comprehensive test coverage

#### Frontend Features
- ✅ React app renders correctly
- ✅ Component structure
- ✅ Test suite working
- ✅ Production build capability

#### Mobile Features  
- ✅ TypeScript configuration
- ✅ Navigation system (tabs + stack)
- ✅ State management (Context API)
- ✅ Custom components and hooks
- ✅ Analytics screens and charts
- ✅ Comprehensive test coverage

### Troubleshooting

#### Common Issues and Solutions

**Issue: "Cannot find module" errors**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Issue: Backend tests don't exit cleanly**
- This is expected behavior due to Jest async handles
- Tests pass successfully, just use Ctrl+C to exit

**Issue: Frontend npm audit vulnerabilities**
- These are dev dependency vulnerabilities, not runtime issues
- Running `npm audit fix --force` would break react-scripts
- Safe to ignore for testing purposes

**Issue: Mobile async storage compatibility**
```bash
npm install @react-native-async-storage/async-storage@1.23.1
```

**Issue: Expo CLI not found**
```bash
npm install -g @expo/cli
```

### Success Criteria

The repository is fully test-ready when:
- ✅ All 47 tests pass (15 backend + 3 frontend + 29 mobile)
- ✅ All projects build without errors
- ✅ All development servers start successfully
- ✅ No critical linting errors
- ✅ Environment configuration works
- ✅ Dependencies install cleanly

### Performance Benchmarks

Expected test execution times:
- Backend tests: ~1-2 seconds
- Frontend tests: ~1-2 seconds  
- Mobile tests: ~2-10 seconds
- Full test suite: ~5-15 seconds

### Environment Verification

After setup, verify these endpoints work:
- Backend API: http://localhost:5000/api/health
- Frontend App: http://localhost:3000
- Mobile App: Expo DevTools interface

---

**✅ This repository is production-ready for testing and development!**