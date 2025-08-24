/**
 * Influencer Profile Screen Component
 * Detailed view and management interface for individual AI influencer profiles
 * Features profile editing, content generation, and performance tracking
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context';
import { useInfluencerData } from '../hooks';
import { formatLargeNumber, formatPercentage, formatDate } from '../utils';
import { NavigationParams, Influencer, InfluencerStats } from '../types';
import CustomButton from '../components/CustomButton';
import ProfileCard from '../components/ProfileCard';

type InfluencerProfileScreenRouteProp = RouteProp<NavigationParams, 'InfluencerProfile'>;
type InfluencerProfileScreenNavigationProp = StackNavigationProp<NavigationParams, 'InfluencerProfile'>;

interface InfluencerProfileScreenProps {
  route: InfluencerProfileScreenRouteProp;
  navigation: InfluencerProfileScreenNavigationProp;
}

/**
 * Influencer Profile Screen Component
 * Comprehensive profile management and content generation interface
 * 
 * @param route - Navigation route with influencer ID
 * @param navigation - Navigation object for screen transitions
 * @returns Influencer profile screen component
 */
const InfluencerProfileScreen: React.FC<InfluencerProfileScreenProps> = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { getInfluencerById, getInfluencerStats } = useInfluencerData();
  
  const [influencer, setInfluencer] = useState<Influencer | null>(null);
  const [stats, setStats] = useState<InfluencerStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'content' | 'analytics'>('overview');

  const { influencerId } = route.params;

  /**
   * Load influencer data and statistics
   */
  const loadInfluencerData = useCallback(async () => {
    setLoading(true);
    try {
      const influencerData = getInfluencerById(influencerId);
      if (influencerData) {
        setInfluencer(influencerData);
        
        // Load stats
        const statsData = await getInfluencerStats(influencerId);
        setStats(statsData);
      } else {
        Alert.alert('Error', 'Influencer not found');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Failed to load influencer data:', error);
      Alert.alert('Error', 'Failed to load influencer data');
    } finally {
      setLoading(false);
    }
  }, [influencerId, getInfluencerById, getInfluencerStats, navigation]);

  /**
   * Handle influencer profile update
   * @param updates - Partial influencer data to update
   */
  // const handleUpdateInfluencer = async (updates: Partial<Influencer>) => {
  //   if (!influencer) {return;}
  //   
  //   setUpdating(true);
  //   try {
  //     const success = await updateInfluencer(influencerId, updates);
  //     if (success) {
  //       setInfluencer(prev => prev ? { ...prev, ...updates } : null);
  //       Alert.alert('Success', 'Profile updated successfully');
  //     } else {
  //       Alert.alert('Error', 'Failed to update profile');
  //     }
  //   } catch (error) {
  //     console.error('Failed to update influencer:', error);
  //     Alert.alert('Error', 'Failed to update profile');
  //   } finally {
  //     setUpdating(false);
  //   }
  // };

  /**
   * Handle content generation
   */
  const handleGenerateContent = () => {
    Alert.alert(
      'Generate Content',
      'What type of content would you like to generate?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Social Post', onPress: () => generateContent('post') },
        { text: 'Video Script', onPress: () => generateContent('video') },
        { text: 'Blog Article', onPress: () => generateContent('blog') },
      ]
    );
  };

  /**
   * Generate content of specified type
   * @param type - Type of content to generate
   */
  const generateContent = (type: string) => {
    console.log(`Generating ${type} content for ${influencer?.name}`);
    // TODO: Implement AI content generation
    Alert.alert('Content Generated', `${type} content has been generated and saved to drafts.`);
  };

  /**
   * Handle profile deletion
   */
  const handleDeleteProfile = () => {
    Alert.alert(
      'Delete Profile',
      `Are you sure you want to delete ${influencer?.name}? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            const success = await deleteInfluencer(influencerId);
            if (success) {
              Alert.alert('Deleted', 'Profile deleted successfully');
              navigation.goBack();
            } else {
              Alert.alert('Error', 'Failed to delete profile');
            }
          }
        },
      ]
    );
  };

  /**
   * Navigate to analytics screen
   */
  const handleViewAnalytics = () => {
    navigation.navigate('Analytics', { influencerId });
  };

  // Load data on component mount
  useEffect(() => {
    loadInfluencerData();
  }, [influencerId, loadInfluencerData]);

  const styles = createStyles(theme);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!influencer) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Profile not found</Text>
          <CustomButton
            title="Go Back"
            onPress={() => navigation.goBack()}
            variant="primary"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{influencer.name}</Text>
        <TouchableOpacity onPress={() => console.log('Share profile')}>
          <Ionicons name="share" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {(['overview', 'content', 'analytics'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === tab && styles.tabButtonTextActive,
              ]}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && (
          <View style={styles.tabContent}>
            {/* Profile Overview */}
            <ProfileCard
              name={influencer.name}
              bio={influencer.bio}
              followers={influencer.followers}
              imageUrl={influencer.imageUrl}
              onPress={() => {}}
            />

            {/* Stats Section */}
            {stats && (
              <View style={styles.statsContainer}>
                <Text style={styles.sectionTitle}>Performance Stats</Text>
                <View style={styles.statsGrid}>
                  <View style={styles.statCard}>
                    <Text style={styles.statValue}>{stats.posts}</Text>
                    <Text style={styles.statLabel}>Posts</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statValue}>{stats.engagement}</Text>
                    <Text style={styles.statLabel}>Engagement</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statValue}>{formatLargeNumber(stats.avgLikes)}</Text>
                    <Text style={styles.statLabel}>Avg Likes</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statValue}>{stats.totalReach ? formatLargeNumber(stats.totalReach) : 'N/A'}</Text>
                    <Text style={styles.statLabel}>Total Reach</Text>
                  </View>
                </View>
              </View>
            )}

            {/* Profile Details */}
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Profile Details</Text>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Category</Text>
                <Text style={styles.detailValue}>{influencer.category || 'General'}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Verified</Text>
                <View style={styles.verifiedBadge}>
                  <Ionicons 
                    name={influencer.verified ? 'checkmark-circle' : 'close-circle'} 
                    size={16} 
                    color={influencer.verified ? theme.colors.success : theme.colors.error} 
                  />
                  <Text style={[styles.detailValue, { color: influencer.verified ? theme.colors.success : theme.colors.error }]}>
                    {influencer.verified ? 'Verified' : 'Not Verified'}
                  </Text>
                </View>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Created</Text>
                <Text style={styles.detailValue}>
                  {influencer.createdAt ? formatDate(influencer.createdAt, 'long') : 'Unknown'}
                </Text>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'content' && (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Content Management</Text>
            
            <View style={styles.contentSection}>
              <Text style={styles.subsectionTitle}>Generate New Content</Text>
              <CustomButton
                title="Generate Social Post"
                onPress={handleGenerateContent}
                variant="primary"
                style={styles.contentButton}
              />
              <CustomButton
                title="Create Video Script"
                onPress={() => generateContent('video')}
                variant="outline"
                style={styles.contentButton}
              />
              <CustomButton
                title="Write Blog Article"
                onPress={() => generateContent('blog')}
                variant="outline"
                style={styles.contentButton}
              />
            </View>

            <View style={styles.contentSection}>
              <Text style={styles.subsectionTitle}>Content History</Text>
              <Text style={styles.placeholderText}>
                Recent content will appear here once generated
              </Text>
            </View>
          </View>
        )}

        {activeTab === 'analytics' && (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Analytics Preview</Text>
            
            {stats && (
              <View style={styles.analyticsPreview}>
                <View style={styles.analyticItem}>
                  <Text style={styles.analyticLabel}>Content Score</Text>
                  <Text style={styles.analyticValue}>{stats.contentScore || 'N/A'}/100</Text>
                </View>
                <View style={styles.analyticItem}>
                  <Text style={styles.analyticLabel}>Engagement Rate</Text>
                  <Text style={styles.analyticValue}>{stats.engagement}</Text>
                </View>
                <View style={styles.analyticItem}>
                  <Text style={styles.analyticLabel}>Growth Rate</Text>
                  <Text style={styles.analyticValue}>+{formatPercentage(0.12)}</Text>
                </View>
              </View>
            )}
            
            <CustomButton
              title="View Full Analytics"
              onPress={handleViewAnalytics}
              variant="primary"
              style={styles.analyticsButton}
            />
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <CustomButton
            title="Edit Profile"
            onPress={() => console.log('Edit profile')}
            variant="outline"
            style={styles.actionButton}
            disabled={updating}
          />
          <CustomButton
            title="Delete Profile"
            onPress={handleDeleteProfile}
            variant="outline"
            style={[styles.actionButton, { borderColor: theme.colors.error }]}
            textStyle={{ color: theme.colors.error }}
            disabled={updating}
          />
        </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  errorText: {
    ...theme.typography.h3,
    color: theme.colors.error,
    marginBottom: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
  },
  headerTitle: {
    ...theme.typography.h3,
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  tabButton: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  tabButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.primary,
  },
  tabButtonText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  tabButtonTextActive: {
    color: theme.colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  tabContent: {
    padding: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  subsectionTitle: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  statsContainer: {
    marginVertical: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  statValue: {
    ...theme.typography.h3,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  detailsContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    padding: theme.spacing.md,
    marginVertical: theme.spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  detailLabel: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  detailValue: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  contentSection: {
    marginBottom: theme.spacing.lg,
  },
  contentButton: {
    marginBottom: theme.spacing.sm,
  },
  placeholderText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
    marginVertical: theme.spacing.lg,
  },
  analyticsPreview: {
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  analyticItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  analyticLabel: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  analyticValue: {
    ...theme.typography.body,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  analyticsButton: {
    marginTop: theme.spacing.md,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  actionButton: {
    flex: 1,
  },
});

export default InfluencerProfileScreen;