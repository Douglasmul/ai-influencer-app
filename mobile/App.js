/**
 * Main App Component
 * Entry point for the AI Influencer mobile application
 * Sets up navigation container, global providers, and app configuration
 *
 * Features:
 * - React Navigation stack and tab navigator
 * - Theme provider for consistent styling
 * - App provider for global state management
 * - Error boundary for crash handling
 * - Safe area handling
 * - Status bar configuration
 *
 * @returns {React.Component} Main App component
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './navigation/AppNavigator';
import { ThemeProvider, AppProvider } from './context';
import { ErrorBoundary } from './components';

export default function App() {
  return (
    <ErrorBoundary onError={(error, errorInfo) => {
      // TODO: Send error to crash reporting service
      console.error('App Error:', error);
      console.error('Error Info:', errorInfo);
    }}>
      <ThemeProvider>
        <AppProvider>
          <NavigationContainer>
            {/* 
              Main app navigation structure
              Combines tab navigation for main sections with stack navigation for details
            */}
            <AppNavigator />

            {/* 
              Global status bar configuration
              Adapts to current theme automatically
            */}
            <StatusBar style="light" backgroundColor="#007ACC" />
          </NavigationContainer>
        </AppProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

/**
 * TODO: Future enhancements
 * - Add Redux/Context API for state management ✓ (Added Context API)
 * - Implement authentication flow ✓ (Added useAuth hook)
 * - Add error boundary for crash handling ✓ (Added ErrorBoundary)
 * - Set up analytics tracking
 * - Add deep linking support
 * - Implement push notifications
 * - Add offline support with caching
 * - Connect to backend API for real data ✓ (Added API client)
 * - Add loading states and error handling ✓ (Added to context and hooks)
 * - Implement theme provider for dark/light mode ✓ (Added ThemeProvider)
 * - Add comprehensive testing suite
 * - Implement biometric authentication
 * - Add data export functionality
 * - Set up crash reporting service integration
 */
