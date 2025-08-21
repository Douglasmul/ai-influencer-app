/**
 * Custom hook for managing influencer data
 * Provides CRUD operations and data fetching for influencers
 */

import { useState, useEffect } from 'react';
import { Influencer, InfluencerStats, APIResponse } from '../types';
import { useApp } from '../context';
import { apiClient } from '../utils';

interface UseInfluencerDataReturn {
  influencers: Influencer[];
  loading: boolean;
  error: string | null;
  refreshInfluencers: () => Promise<void>;
  getInfluencerById: (id: number) => Influencer | undefined;
  getInfluencerStats: (id: number) => Promise<InfluencerStats | null>;
  createInfluencer: (data: Omit<Influencer, 'id'>) => Promise<Influencer | null>;
  updateInfluencer: (id: number, data: Partial<Influencer>) => Promise<boolean>;
  deleteInfluencer: (id: number) => Promise<boolean>;
}

/**
 * Hook for managing influencer data operations
 * Integrates with global app state and provides data operations
 * 
 * @returns Object containing influencer data and operations
 */
export const useInfluencerData = (): UseInfluencerDataReturn => {
  const { influencers, setInfluencers, loading, setLoading, error, setError } = useApp();
  const [localLoading, setLocalLoading] = useState(false);

  /**
   * Refresh influencers data from API
   */
  const refreshInfluencers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiClient.getInfluencers();
      if (response.success && response.data) {
        setInfluencers(response.data);
      } else {
        setError(response.error || 'Failed to fetch influencers');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get influencer by ID
   * @param id - Influencer ID
   * @returns Influencer object or undefined
   */
  const getInfluencerById = (id: number): Influencer | undefined => {
    return influencers.find(influencer => influencer.id === id);
  };

  /**
   * Get influencer statistics
   * @param id - Influencer ID
   * @returns Promise resolving to stats or null
   */
  const getInfluencerStats = async (id: number): Promise<InfluencerStats | null> => {
    try {
      const response = await apiClient.getInfluencerStats(id);
      return response.success ? response.data : null;
    } catch (err) {
      console.error('Failed to fetch influencer stats:', err);
      return null;
    }
  };

  /**
   * Create a new influencer
   * @param data - Influencer data without ID
   * @returns Promise resolving to created influencer or null
   */
  const createInfluencer = async (data: Omit<Influencer, 'id'>): Promise<Influencer | null> => {
    setLocalLoading(true);
    
    try {
      const response = await apiClient.createInfluencer(data);
      if (response.success && response.data) {
        setInfluencers(current => [...current, response.data]);
        return response.data;
      }
      setError(response.error || 'Failed to create influencer');
      return null;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create influencer');
      return null;
    } finally {
      setLocalLoading(false);
    }
  };

  /**
   * Update an existing influencer
   * @param id - Influencer ID
   * @param data - Partial influencer data to update
   * @returns Promise resolving to success boolean
   */
  const updateInfluencer = async (id: number, data: Partial<Influencer>): Promise<boolean> => {
    setLocalLoading(true);
    
    try {
      const response = await apiClient.updateInfluencer(id, data);
      if (response.success) {
        setInfluencers(current => 
          current.map(influencer => 
            influencer.id === id ? { ...influencer, ...data } : influencer
          )
        );
        return true;
      }
      setError(response.error || 'Failed to update influencer');
      return false;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update influencer');
      return false;
    } finally {
      setLocalLoading(false);
    }
  };

  /**
   * Delete an influencer
   * @param id - Influencer ID
   * @returns Promise resolving to success boolean
   */
  const deleteInfluencer = async (id: number): Promise<boolean> => {
    setLocalLoading(true);
    
    try {
      const response = await apiClient.deleteInfluencer(id);
      if (response.success) {
        setInfluencers(current => current.filter(influencer => influencer.id !== id));
        return true;
      }
      setError(response.error || 'Failed to delete influencer');
      return false;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete influencer');
      return false;
    } finally {
      setLocalLoading(false);
    }
  };

  return {
    influencers,
    loading: loading || localLoading,
    error,
    refreshInfluencers,
    getInfluencerById,
    getInfluencerStats,
    createInfluencer,
    updateInfluencer,
    deleteInfluencer,
  };
};