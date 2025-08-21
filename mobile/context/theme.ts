/**
 * Theme configuration for the AI Influencer Mobile App
 * Provides light and dark theme definitions with comprehensive design tokens
 */

import { Theme } from '../types';

const lightTheme: Theme = {
  mode: 'light',
  colors: {
    primary: '#007ACC',
    secondary: '#4A90E2',
    background: '#FFFFFF',
    surface: '#F8F9FA',
    text: '#212529',
    textSecondary: '#6C757D',
    border: '#DEE2E6',
    error: '#DC3545',
    success: '#28A745',
    warning: '#FFC107',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: 'bold',
      lineHeight: 34,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      lineHeight: 30,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 26,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal',
      lineHeight: 22,
    },
    caption: {
      fontSize: 14,
      fontWeight: 'normal',
      lineHeight: 18,
    },
  },
};

const darkTheme: Theme = {
  mode: 'dark',
  colors: {
    primary: '#4A90E2',
    secondary: '#007ACC',
    background: '#1A1A1A',
    surface: '#2D2D2D',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    border: '#404040',
    error: '#FF6B6B',
    success: '#51CF66',
    warning: '#FFD43B',
  },
  spacing: lightTheme.spacing,
  typography: lightTheme.typography,
};

export { lightTheme, darkTheme };