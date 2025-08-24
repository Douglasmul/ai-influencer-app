/**
 * Custom hook for authentication management
 * Handles user authentication, session management, and auth state
 */

import { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { useApp } from '../context';
import { apiClient, secureStorage } from '../utils';

interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (_email: string, _password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (_email: string, _password: string, _name: string) => Promise<boolean>;
  resetPassword: (_email: string) => Promise<boolean>;
  updateProfile: (_data: Partial<User>) => Promise<boolean>;
  refreshSession: () => Promise<void>;
}

/**
 * Hook for managing user authentication and session
 * Provides complete authentication flow and user management
 * 
 * @returns Object containing auth state and operations
 */
export const useAuth = (): UseAuthReturn => {
  const { user, setUser } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = user !== null;

  /**
   * Initialize auth state from stored session
   */
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  /**
   * Initialize authentication state from secure storage
   */
  const initializeAuth = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = await secureStorage.getItem('authToken');
      if (token) {
        await refreshSession();
      }
    } catch (err) {
      console.error('Failed to initialize auth:', err);
    } finally {
      setIsLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Login user with email and password
   * @param email - User email
   * @param password - User password
   * @returns Promise resolving to success boolean
   */
  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.login(email, password);
      
      if (response.success && response.data) {
        const { user: userData, token } = response.data;
        
        // Store token securely
        await secureStorage.setItem('authToken', token);
        
        // Update user state
        setUser(userData);
        
        return true;
      } else {
        setError(response.error || 'Login failed');
        return false;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logout user and clear session
   */
  const logout = async (): Promise<void> => {
    setIsLoading(true);
    
    try {
      // Call logout API
      await apiClient.logout();
      
      // Clear stored token
      await secureStorage.removeItem('authToken');
      
      // Clear user state
      setUser(null);
      setError(null);
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Register new user account
   * @param email - User email
   * @param password - User password
   * @param name - User name
   * @returns Promise resolving to success boolean
   */
  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.register(email, password, name);
      
      if (response.success && response.data) {
        const { user: userData, token } = response.data;
        
        // Store token securely
        await secureStorage.setItem('authToken', token);
        
        // Update user state
        setUser(userData);
        
        return true;
      } else {
        setError(response.error || 'Registration failed');
        return false;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Reset user password
   * @param email - User email
   * @returns Promise resolving to success boolean
   */
  const resetPassword = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.resetPassword(email);
      
      if (response.success) {
        return true;
      } else {
        setError(response.error || 'Password reset failed');
        return false;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Update user profile
   * @param data - Partial user data to update
   * @returns Promise resolving to success boolean
   */
  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    if (!user) {return false;}
    
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.updateProfile(data);
      
      if (response.success && response.data) {
        setUser({ ...user, ...response.data });
        return true;
      } else {
        setError(response.error || 'Profile update failed');
        return false;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Network error';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Refresh user session and data
   */
  const refreshSession = useCallback(async (): Promise<void> => {
    try {
      const token = await secureStorage.getItem('authToken');
      if (!token) {
        setUser(null);
        return;
      }

      const response = await apiClient.getProfile();
      
      if (response.success && response.data) {
        setUser(response.data);
      } else {
        // Invalid token, clear session
        await logout();
      }
    } catch (err) {
      console.error('Session refresh failed:', err);
      await logout();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    register,
    resetPassword,
    updateProfile,
    refreshSession,
  };
};