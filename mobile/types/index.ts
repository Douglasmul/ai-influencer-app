/**
 * Type definitions for the AI Influencer Mobile App
 * Comprehensive type system for type safety and developer experience
 */

// Import TextStyle from react-native for proper typing
import { TextStyle } from 'react-native';

export interface Influencer {
  id: number;
  name: string;
  bio: string;
  followers: number;
  imageUrl?: string;
  verified?: boolean;
  category?: string;
  engagement?: number;
  posts?: number;
  avgLikes?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface InfluencerStats {
  posts: number;
  engagement: string;
  avgLikes: number;
  totalReach?: number;
  contentScore?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscription?: 'free' | 'pro' | 'enterprise';
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  analytics: boolean;
  autoSync: boolean;
}

export interface Theme {
  mode: 'light' | 'dark';
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    body: TextStyle;
    caption: TextStyle;
  };
}

export interface AnalyticsData {
  period: 'week' | 'month' | 'quarter' | 'year';
  metrics: {
    impressions: number;
    engagement: number;
    followers: number;
    posts: number;
  };
  chartData: ChartDataPoint[];
}

export interface ChartDataPoint {
  label: string;
  value: number;
  date: string;
}

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface NavigationParams {
  Home: undefined;
  Details: { influencer: Influencer };
  Analytics: { influencerId?: number };
  Settings: undefined;
  InfluencerProfile: { influencerId: number };
}