import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import ProfileCard from '../components/ProfileCard';

/**
 * HomeScreen Component
 * Main screen displaying a list of AI influencer profiles
 * Features sample data and navigation to detail screens
 *
 * @param {Object} navigation - React Navigation object
 * @returns {React.Component} HomeScreen component
 */
const HomeScreen = ({ navigation }) => {
  // Sample data for AI influencers
  // TODO: Replace with data from API/backend
  const sampleInfluencers = [
    {
      id: 1,
      name: 'Luna AI',
      bio: 'Fashion and lifestyle content creator specializing in sustainable brands',
      followers: 125000,
      imageUrl: null // Using placeholder
    },
    {
      id: 2,
      name: 'Tech Sage',
      bio: 'AI-powered tech reviewer and gadget enthusiast',
      followers: 89500,
      imageUrl: null
    },
    {
      id: 3,
      name: 'Wellness Maya',
      bio: 'Virtual wellness coach promoting healthy living and mindfulness',
      followers: 67800,
      imageUrl: null
    },
    {
      id: 4,
      name: 'Chef Pixel',
      bio: 'Digital culinary artist sharing creative recipes and cooking tips',
      followers: 142300,
      imageUrl: null
    }
  ];

  /**
   * Handles navigation to details screen when profile card is pressed
   * @param {Object} influencer - Selected influencer data
   */
  const handleProfilePress = influencer => {
    navigation.navigate('Details', { influencer });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007ACC" />

      <View style={styles.header}>
        <Text style={styles.title}>Your AI Influencers</Text>
        <Text style={styles.subtitle}>Manage and explore your virtual content creators</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sampleInfluencers.map(influencer => (
          <ProfileCard
            key={influencer.id}
            name={influencer.name}
            bio={influencer.bio}
            followers={influencer.followers}
            imageUrl={influencer.imageUrl}
            onPress={() => handleProfilePress(influencer)}
          />
        ))}

        {/* TODO: Add "Create New Influencer" card */}
        <View style={styles.createNewCard}>
          <Text style={styles.createNewText}>+ Create New AI Influencer</Text>
          <Text style={styles.createNewSubtext}>Build your next virtual personality</Text>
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
  header: {
    backgroundColor: '#007ACC',
    paddingHorizontal: 16,
    paddingBottom: 20,
    paddingTop: 10
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16,
    color: '#E6F3FF',
    opacity: 0.9
  },
  scrollView: {
    flex: 1
  },
  scrollContent: {
    paddingVertical: 16,
    paddingBottom: 32
  },
  createNewCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#E6F3FF',
    borderRadius: 12,
    padding: 24,
    borderWidth: 2,
    borderColor: '#007ACC',
    borderStyle: 'dashed',
    alignItems: 'center'
  },
  createNewText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007ACC',
    marginBottom: 4
  },
  createNewSubtext: {
    fontSize: 14,
    color: '#0066AA',
    textAlign: 'center'
  }
});

export default HomeScreen;
