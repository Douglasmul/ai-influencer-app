/**
 * Analytics Screen Component
 * Displays comprehensive analytics and performance metrics for AI influencers
 * Features interactive charts, metrics overview, and performance insights
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../context';
import { useInfluencerData } from '../hooks';
import { formatLargeNumber, formatPercentage } from '../utils';
import { NavigationParams, AnalyticsData, ChartDataPoint } from '../types';
import AnalyticsChart from '../components/AnalyticsChart';
import CustomButton from '../components/CustomButton';

type AnalyticsScreenRouteProp = RouteProp<NavigationParams, 'Analytics'>;
type AnalyticsScreenNavigationProp = StackNavigationProp<NavigationParams, 'Analytics'>;

interface AnalyticsScreenProps {
  route: AnalyticsScreenRouteProp;
  navigation: AnalyticsScreenNavigationProp;
}

/**
 * Analytics Screen Component
 * Shows detailed performance metrics and insights for influencer management
 * 
 * @param route - Navigation route with optional influencer ID
 * @param navigation - Navigation object for screen transitions
 * @returns Analytics screen component
 */
const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({ route, navigation: _navigation }) => {
  const { theme } = useTheme();
  const { influencers } = useInfluencerData();
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);

  const influencerId = route.params?.influencerId;
  const selectedInfluencer = influencerId ? 
    influencers.find(inf => inf.id === influencerId) : null;

  /**
   * Load analytics data for the selected period
   */
  const loadAnalyticsData = useCallback(async () => {
    setLoading(true);
    try {
      // Mock analytics data - replace with actual API call
      const mockData: AnalyticsData = {
        period: selectedPeriod,
        metrics: {
          impressions: Math.floor(Math.random() * 1000000) + 500000,
          engagement: Math.floor(Math.random() * 10000) + 5000,
          followers: Math.floor(Math.random() * 50000) + 25000,
          posts: Math.floor(Math.random() * 100) + 50,
        },
        chartData: generateMockChartData(selectedPeriod),
      };

      setAnalyticsData(mockData);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedPeriod]);

  /**
   * Generate mock chart data based on period
   * @param period - Time period for data generation
   * @returns Array of chart data points
   */
  const generateMockChartData = (period: string): ChartDataPoint[] => {
    const dataPoints = period === 'week' ? 7 : period === 'month' ? 30 : 90;
    
    return Array.from({ length: dataPoints }, (_, index) => ({
      label: `Day ${index + 1}`,
      value: Math.floor(Math.random() * 1000) + 100,
      date: new Date(Date.now() - (dataPoints - index) * 24 * 60 * 60 * 1000).toISOString(),
    }));
  };

  /**
   * Handle period selection change
   * @param period - New period selection
   */
  const handlePeriodChange = (period: 'week' | 'month' | 'quarter' | 'year') => {
    setSelectedPeriod(period);
  };

  /**
   * Handle refresh action
   */
  const handleRefresh = async () => {
    setRefreshing(true);
    await loadAnalyticsData();
    setRefreshing(false);
  };

  /**
   * Handle export analytics action
   */
  const handleExportAnalytics = () => {
    // TODO: Implement analytics export functionality
    if (process.env.NODE_ENV !== 'test') {
      console.log('Export analytics requested');
    }
  };

  // Load data on component mount and period change
  useEffect(() => {
    loadAnalyticsData();
  }, [selectedPeriod, loadAnalyticsData]);

  const styles = createStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {selectedInfluencer ? `${selectedInfluencer.name} Analytics` : 'Analytics Overview'}
          </Text>
          <Text style={styles.subtitle}>
            Performance insights and metrics
          </Text>
        </View>

        {/* Period Selection */}
        <View style={styles.periodSelector}>
          {(['week', 'month', 'quarter', 'year'] as const).map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.periodButtonActive,
              ]}
              onPress={() => handlePeriodChange(period)}
            >
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === period && styles.periodButtonTextActive,
                ]}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loadingText}>Loading analytics...</Text>
          </View>
        ) : analyticsData ? (
          <>
            {/* Metrics Overview */}
            <View style={styles.metricsContainer}>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>
                  {formatLargeNumber(analyticsData.metrics.impressions)}
                </Text>
                <Text style={styles.metricLabel}>Impressions</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>
                  {formatLargeNumber(analyticsData.metrics.engagement)}
                </Text>
                <Text style={styles.metricLabel}>Engagement</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>
                  {formatLargeNumber(analyticsData.metrics.followers)}
                </Text>
                <Text style={styles.metricLabel}>Followers</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>
                  {analyticsData.metrics.posts}
                </Text>
                <Text style={styles.metricLabel}>Posts</Text>
              </View>
            </View>

            {/* Analytics Chart */}
            <View style={styles.chartContainer}>
              <Text style={styles.chartTitle}>Performance Trend</Text>
              <AnalyticsChart
                data={analyticsData.chartData}
                height={200}
                color={theme.colors.primary}
              />
            </View>

            {/* Action Buttons */}
            <View style={styles.actionsContainer}>
              <CustomButton
                title="Export Report"
                onPress={handleExportAnalytics}
                variant="outline"
                style={styles.actionButton}
              />
              <CustomButton
                title="View Details"
                onPress={() => console.log('View details pressed')}
                variant="primary"
                style={styles.actionButton}
              />
            </View>

            {/* Insights Section */}
            <View style={styles.insightsContainer}>
              <Text style={styles.sectionTitle}>Key Insights</Text>
              <Text style={styles.insightText}>
                • Engagement rate increased by 12% this {selectedPeriod}
              </Text>
              <Text style={styles.insightText}>
                • Best performing content: Tech reviews and tutorials
              </Text>
              <Text style={styles.insightText}>
                • Optimal posting time: 2-4 PM on weekdays
              </Text>
              <Text style={styles.insightText}>
                • Audience growth: +{formatPercentage(0.085)} compared to last {selectedPeriod}
              </Text>
            </View>
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No analytics data available</Text>
            <CustomButton
              title="Refresh"
              onPress={loadAnalyticsData}
              variant="primary"
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

/**
 * Create styles based on theme
 * @param theme - Current theme object
 * @returns StyleSheet object
 */
const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.primary,
  },
  title: {
    ...theme.typography.h2,
    color: '#fff',
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.body,
    color: '#fff',
    opacity: 0.9,
  },
  periodSelector: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    justifyContent: 'space-around',
  },
  periodButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
  },
  periodButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  periodButtonText: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: '#fff',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  loadingText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  metricCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  metricValue: {
    ...theme.typography.h3,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  metricLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  chartContainer: {
    margin: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: theme.spacing.md,
  },
  chartTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  insightsContainer: {
    margin: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  insightText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    lineHeight: 22,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
});

export default AnalyticsScreen;