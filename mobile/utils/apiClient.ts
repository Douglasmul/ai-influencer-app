/**
 * API Client for AI Influencer Mobile App
 * Handles all API communications with proper error handling and typing
 */

import { Influencer, InfluencerStats, User, AnalyticsData, APIResponse } from '../types';

// Base API configuration
const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://api.ai-influencer.com/api';

const API_TIMEOUT = 10000; // 10 seconds

/**
 * HTTP methods enum
 */
// enum HttpMethod {
//   GET = 'GET',
//   POST = 'POST',
//   PUT = 'PUT',
//   DELETE = 'DELETE',
//   PATCH = 'PATCH',
// }

/**
 * Base API client class
 */
class APIClient {
  private baseURL: string;
  private timeout: number;
  private authToken: string | null = null;

  constructor(baseURL: string, timeout: number = API_TIMEOUT) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  /**
   * Set authentication token
   * @param token - Auth token
   */
  setAuthToken(token: string | null): void {
    this.authToken = token;
  }

  /**
   * Make HTTP request with proper error handling
   * @param endpoint - API endpoint
   * @param method - HTTP method
   * @param data - Request data
   * @returns Promise with typed response
   */
  private async makeRequest<T>(
    endpoint: string,
    method: HttpMethod = HttpMethod.GET,
    data?: any
  ): Promise<APIResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };

      // Add auth token if available
      if (this.authToken) {
        headers.Authorization = `Bearer ${this.authToken}`;
      }

      const config: RequestInit = {
        method,
        headers,
        signal: AbortSignal.timeout(this.timeout),
      };

      // Add body for POST/PUT/PATCH requests
      if (data && method !== HttpMethod.GET && method !== HttpMethod.DELETE) {
        config.body = JSON.stringify(data);
      }

      const response = await fetch(url, config);
      const responseData = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: responseData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      return {
        success: true,
        data: responseData.data || responseData,
        message: responseData.message,
      };
    } catch (error) {
      // Handle different types of errors
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return {
            success: false,
            error: 'Request timeout - please check your connection',
          };
        }
        return {
          success: false,
          error: error.message,
        };
      }
      
      return {
        success: false,
        error: 'An unexpected error occurred',
      };
    }
  }

  // Authentication endpoints
  
  /**
   * Login user
   * @param email - User email
   * @param password - User password
   * @returns Promise with auth response
   */
  async login(email: string, password: string): Promise<APIResponse<{ user: User; token: string }>> {
    return this.makeRequest('/auth/login', HttpMethod.POST, { email, password });
  }

  /**
   * Register new user
   * @param email - User email
   * @param password - User password
   * @param name - User name
   * @returns Promise with auth response
   */
  async register(email: string, password: string, name: string): Promise<APIResponse<{ user: User; token: string }>> {
    return this.makeRequest('/auth/register', HttpMethod.POST, { email, password, name });
  }

  /**
   * Logout user
   * @returns Promise with logout response
   */
  async logout(): Promise<APIResponse<void>> {
    return this.makeRequest('/auth/logout', HttpMethod.POST);
  }

  /**
   * Reset password
   * @param email - User email
   * @returns Promise with reset response
   */
  async resetPassword(email: string): Promise<APIResponse<void>> {
    return this.makeRequest('/auth/reset-password', HttpMethod.POST, { email });
  }

  /**
   * Get user profile
   * @returns Promise with user data
   */
  async getProfile(): Promise<APIResponse<User>> {
    return this.makeRequest('/user/profile');
  }

  /**
   * Update user profile
   * @param data - Partial user data
   * @returns Promise with updated user data
   */
  async updateProfile(data: Partial<User>): Promise<APIResponse<User>> {
    return this.makeRequest('/user/profile', HttpMethod.PUT, data);
  }

  // Influencer endpoints

  /**
   * Get all influencers
   * @returns Promise with influencers array
   */
  async getInfluencers(): Promise<APIResponse<Influencer[]>> {
    return this.makeRequest('/influencers');
  }

  /**
   * Get influencer by ID
   * @param id - Influencer ID
   * @returns Promise with influencer data
   */
  async getInfluencer(id: number): Promise<APIResponse<Influencer>> {
    return this.makeRequest(`/influencers/${id}`);
  }

  /**
   * Create new influencer
   * @param data - Influencer data without ID
   * @returns Promise with created influencer
   */
  async createInfluencer(data: Omit<Influencer, 'id'>): Promise<APIResponse<Influencer>> {
    return this.makeRequest('/influencers', HttpMethod.POST, data);
  }

  /**
   * Update influencer
   * @param id - Influencer ID
   * @param data - Partial influencer data
   * @returns Promise with updated influencer
   */
  async updateInfluencer(id: number, data: Partial<Influencer>): Promise<APIResponse<Influencer>> {
    return this.makeRequest(`/influencers/${id}`, HttpMethod.PUT, data);
  }

  /**
   * Delete influencer
   * @param id - Influencer ID
   * @returns Promise with deletion response
   */
  async deleteInfluencer(id: number): Promise<APIResponse<void>> {
    return this.makeRequest(`/influencers/${id}`, HttpMethod.DELETE);
  }

  /**
   * Get influencer statistics
   * @param id - Influencer ID
   * @returns Promise with stats data
   */
  async getInfluencerStats(id: number): Promise<APIResponse<InfluencerStats>> {
    return this.makeRequest(`/influencers/${id}/stats`);
  }

  // Analytics endpoints

  /**
   * Get analytics data
   * @param period - Time period for analytics
   * @returns Promise with analytics data
   */
  async getAnalytics(period: 'week' | 'month' | 'quarter' | 'year'): Promise<APIResponse<AnalyticsData>> {
    return this.makeRequest(`/analytics?period=${period}`);
  }

  /**
   * Get influencer analytics
   * @param id - Influencer ID
   * @param period - Time period for analytics
   * @returns Promise with influencer analytics
   */
  async getInfluencerAnalytics(id: number, period: string): Promise<APIResponse<AnalyticsData>> {
    return this.makeRequest(`/analytics/influencer/${id}?period=${period}`);
  }
}

// Export singleton instance
export const apiClient = new APIClient(API_BASE_URL);

// Export mock data for development/testing
export const mockApiClient = {
  // Mock implementations for offline development
  async getInfluencers(): Promise<APIResponse<Influencer[]>> {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
    
    const mockInfluencers: Influencer[] = [
      {
        id: 1,
        name: 'Luna AI',
        bio: 'Fashion and lifestyle content creator specializing in sustainable brands',
        followers: 125000,
        verified: true,
        category: 'Fashion',
        engagement: 4.8,
        posts: 324,
        avgLikes: 2100,
      },
      {
        id: 2,
        name: 'Tech Sage',
        bio: 'AI-powered tech reviewer and gadget enthusiast',
        followers: 89500,
        verified: false,
        category: 'Technology',
        engagement: 6.2,
        posts: 156,
        avgLikes: 1800,
      },
      {
        id: 3,
        name: 'Wellness Maya',
        bio: 'Virtual wellness coach promoting healthy living and mindfulness',
        followers: 67800,
        verified: true,
        category: 'Health & Wellness',
        engagement: 5.4,
        posts: 278,
        avgLikes: 1200,
      },
    ];

    return {
      success: true,
      data: mockInfluencers,
    };
  },

  async getInfluencerStats(_id: number): Promise<APIResponse<InfluencerStats>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      success: true,
      data: {
        posts: Math.floor(Math.random() * 500) + 100,
        engagement: (Math.random() * 8 + 2).toFixed(1) + '%',
        avgLikes: Math.floor(Math.random() * 5000) + 1000,
        totalReach: Math.floor(Math.random() * 1000000) + 100000,
        contentScore: Math.floor(Math.random() * 100) + 1,
      },
    };
  },
};

// Use mock client in development mode
export default __DEV__ ? mockApiClient : apiClient;