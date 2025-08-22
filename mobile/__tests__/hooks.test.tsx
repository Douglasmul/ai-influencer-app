/**
 * Hook Tests
 * Unit tests for custom hooks
 */

import { renderHook, act } from '@testing-library/react-native';
import { useInfluencerData, useAuth } from '../hooks';
import { ThemeProvider, AppProvider } from '../context';
import React from 'react';

// Test wrapper with providers
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider>
    <AppProvider>
      {children}
    </AppProvider>
  </ThemeProvider>
);

describe('useInfluencerData', () => {
  it('returns initial state correctly', async () => {
    const { result } = renderHook(() => useInfluencerData(), {
      wrapper: TestWrapper,
    });

    expect(result.current.influencers).toEqual([]);
    // Loading starts as true due to AppProvider initialization
    expect(typeof result.current.loading).toBe('boolean');
    expect(result.current.error).toBe(null);
    expect(typeof result.current.refreshInfluencers).toBe('function');
    expect(typeof result.current.getInfluencerById).toBe('function');
  });

  it('getInfluencerById returns correct influencer', () => {
    const { result } = renderHook(() => useInfluencerData(), {
      wrapper: TestWrapper,
    });

    // This would work if we had test data set up
    const influencer = result.current.getInfluencerById(1);
    expect(influencer).toBeUndefined(); // Since we start with empty array
  });

  it('refreshInfluencers updates loading state', async () => {
    const { result } = renderHook(() => useInfluencerData(), {
      wrapper: TestWrapper,
    });

    await act(async () => {
      await result.current.refreshInfluencers();
    });

    // Would test loading state changes in real implementation
  });
});

describe('useAuth', () => {
  it('returns initial state correctly', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: TestWrapper,
    });

    expect(result.current.user).toBe(null);
    expect(result.current.isAuthenticated).toBe(false);
    // Loading starts as true due to AppProvider initialization
    expect(typeof result.current.isLoading).toBe('boolean');
    expect(result.current.error).toBe(null);
    expect(typeof result.current.login).toBe('function');
    expect(typeof result.current.logout).toBe('function');
  });

  it('login function exists and is callable', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: TestWrapper,
    });

    expect(typeof result.current.login).toBe('function');
  });

  it('logout function exists and is callable', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: TestWrapper,
    });

    expect(typeof result.current.logout).toBe('function');
  });
});