/**
 * App Context Provider
 * Global state management for user data, authentication, and app-wide state
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Influencer } from '../types';

interface AppContextType {
  user: User | null;
  influencers: Influencer[];
  loading: boolean;
  error: string | null;
  setUser: (_user: User | null) => void;
  setInfluencers: (_influencers: Influencer[]) => void;
  addInfluencer: (_influencer: Influencer) => void;
  updateInfluencer: (_id: number, _updates: Partial<Influencer>) => void;
  deleteInfluencer: (_id: number) => void;
  setLoading: (_loading: boolean) => void;
  setError: (_error: string | null) => void;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

/**
 * App Provider Component
 * Manages global application state including user and influencer data
 * 
 * @param children - Child components
 * @returns App provider component
 */
export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Add a new influencer to the list
   * @param influencer - New influencer to add
   */
  const addInfluencer = (influencer: Influencer) => {
    setInfluencers(current => [...current, influencer]);
  };

  /**
   * Update an existing influencer
   * @param id - Influencer ID to update
   * @param updates - Partial influencer data to update
   */
  const updateInfluencer = (id: number, updates: Partial<Influencer>) => {
    setInfluencers(current => 
      current.map(influencer => 
        influencer.id === id ? { ...influencer, ...updates } : influencer
      )
    );
  };

  /**
   * Delete an influencer from the list
   * @param id - Influencer ID to delete
   */
  const deleteInfluencer = (id: number) => {
    setInfluencers(current => current.filter(influencer => influencer.id !== id));
  };

  /**
   * Refresh all data from API
   * TODO: Replace with actual API calls
   */
  const refreshData = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data would be fetched here
      // Only log in non-test environment
      if (process.env.NODE_ENV !== 'test') {
        console.log('Data refreshed');
      }
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh data');
    } finally {
      setLoading(false);
    }
  };

  // Initialize app data on mount
  useEffect(() => {
    refreshData();
  }, []);

  const contextValue: AppContextType = {
    user,
    influencers,
    loading,
    error,
    setUser,
    setInfluencers,
    addInfluencer,
    updateInfluencer,
    deleteInfluencer,
    setLoading,
    setError,
    refreshData,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

/**
 * Hook to use app context
 * @returns App context value
 * @throws Error if used outside AppProvider
 */
export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};