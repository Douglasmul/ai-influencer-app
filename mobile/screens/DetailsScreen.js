import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { SAMPLE_PROFILE_PLACEHOLDER } from '../assets/sample-profile';

/**
 * DetailsScreen Component
 * Displays detailed information about a selected AI influencer
 * Shows profile image, stats, bio, and action buttons
 *
 * @param {Object} route - React Navigation route object containing influencer data
 * @param {Object} navigation - React Navigation object
 * @returns {React.Component} DetailsScreen component
 */
const DetailsScreen = ({ route, _navigation }) => {
  // Extract influencer data from navigation params
  const { influencer } = route.params || {};

  // Fallback data if no influencer is passed
  const defaultInfluencer = {
    name: 'AI Influencer',
    bio: 'Virtual content creator',
    followers: 0,
    imageUrl: null
  };

  const profile = influencer || defaultInfluencer;
  const displayImage = profile.imageUrl || SAMPLE_PROFILE_PLACEHOLDER;

  /**
   * Sample stats for the influencer
   * TODO: Replace with real data from API
   */
  const stats = {
    posts: Math.floor(Math.random() * 500) + 100,
    engagement: (Math.random() * 8 + 2).toFixed(1) + '%',
    avgLikes: Math.floor(Math.random() * 5000) + 1000
  };

  /**
   * Handle action button presses
   * TODO: Implement actual functionality
   */
  const handleAction = action => {
    console.log(`Action pressed: ${action}`);
    // TODO: Implement actions like edit, generate content, etc.
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007ACC" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: displayImage }} style={styles.profileImage} resizeMode="cover" />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.followersCount}>{profile.followers.toLocaleString()} followers</Text>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.posts}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.engagement}</Text>
            <Text style={styles.statLabel}>Engagement</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.avgLikes}</Text>
            <Text style={styles.statLabel}>Avg Likes</Text>
          </View>
        </View>

        {/* Bio Section */}
        <View style={styles.bioSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bioText}>{profile.bio}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.primaryButton]}
            onPress={() => handleAction('generate')}
          >
            <Text style={styles.primaryButtonText}>Generate Content</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={() => handleAction('edit')}
          >
            <Text style={styles.secondaryButtonText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={() => handleAction('analytics')}
          >
            <Text style={styles.secondaryButtonText}>View Analytics</Text>
          </TouchableOpacity>
        </View>

        {/* Future Features Section */}
        <View style={styles.futureSection}>
          <Text style={styles.sectionTitle}>Coming Soon</Text>
          <Text style={styles.futureText}>
            • AI-generated posts and captions{'\n'}• Automated posting schedule{'\n'}• Performance
            analytics{'\n'}• Social media platform integration
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  scrollView: {
    flex: 1
  },
  scrollContent: {
    paddingBottom: 32
  },
  profileHeader: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
    marginBottom: 16
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 4,
    borderColor: '#007ACC'
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  followersCount: {
    fontSize: 16,
    color: '#007ACC',
    fontWeight: '600'
  },
  statsContainer: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    marginBottom: 16,
    marginHorizontal: 16,
    borderRadius: 12
  },
  statItem: {
    alignItems: 'center'
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007ACC',
    marginBottom: 4
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500'
  },
  bioSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 16,
    marginHorizontal: 16,
    borderRadius: 12
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12
  },
  bioText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24
  },
  actionsContainer: {
    paddingHorizontal: 16,
    marginBottom: 16
  },
  actionButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center'
  },
  primaryButton: {
    backgroundColor: '#007ACC'
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007ACC'
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  secondaryButtonText: {
    color: '#007ACC',
    fontSize: 16,
    fontWeight: 'bold'
  },
  futureSection: {
    backgroundColor: '#E6F3FF',
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#B3D9FF'
  },
  futureText: {
    fontSize: 14,
    color: '#0066AA',
    lineHeight: 22
  }
});

export default DetailsScreen;
