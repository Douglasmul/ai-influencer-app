#!/bin/bash

# AI Influencer App - Setup Script
# This script ensures the repository is ready for testing and development

echo "🚀 Setting up AI Influencer App for testing..."

# Check if we're in the right directory
if [ ! -f "README.md" ] || [ ! -d "backend" ] || [ ! -d "frontend" ] || [ ! -d "mobile" ]; then
  echo "❌ Error: Please run this script from the ai-influencer-app root directory"
  exit 1
fi

# Setup environment files
echo "📝 Setting up environment files..."
if [ ! -f "backend/.env" ]; then
  if [ -f "backend/.env.example" ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env from .env.example"
  else
    echo "⚠️  Warning: backend/.env.example not found"
  fi
else
  echo "✅ backend/.env already exists"
fi

# Install dependencies for all projects
echo "📦 Installing dependencies..."
echo "Installing backend dependencies..."
cd backend && npm install
if [ $? -ne 0 ]; then
  echo "❌ Failed to install backend dependencies"
  exit 1
fi

echo "Installing frontend dependencies..."
cd ../frontend && npm install  
if [ $? -ne 0 ]; then
  echo "❌ Failed to install frontend dependencies"
  exit 1
fi

echo "Installing mobile dependencies..."
cd ../mobile && npm install
if [ $? -ne 0 ]; then
  echo "❌ Failed to install mobile dependencies"
  exit 1
fi

cd ..

# Run tests to verify setup
echo "🧪 Running tests to verify setup..."
echo "Testing backend..."
cd backend && npm test
if [ $? -ne 0 ]; then
  echo "❌ Backend tests failed"
  exit 1
fi

echo "Testing frontend..."
cd ../frontend && npm test -- --watchAll=false
if [ $? -ne 0 ]; then
  echo "❌ Frontend tests failed"
  exit 1
fi

echo "Testing mobile..."
cd ../mobile && npm test -- --watchAll=false
if [ $? -ne 0 ]; then
  echo "❌ Mobile tests failed"
  exit 1
fi

cd ..

echo "🎉 Setup complete! The AI Influencer App is ready for testing."
echo ""
echo "Quick commands:"
echo "  npm run test:all     - Run all tests"
echo "  npm run build:all    - Build all projects" 
echo "  npm run start:backend - Start backend server (http://localhost:5000)"
echo "  npm run start:frontend - Start frontend app (http://localhost:3000)"
echo "  npm run start:mobile - Start mobile app (Expo)"
echo ""
echo "✅ Repository is fully test-ready!"