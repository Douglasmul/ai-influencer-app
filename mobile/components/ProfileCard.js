import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { SAMPLE_PROFILE_PLACEHOLDER } from '../assets/sample-profile';

/**
 * ProfileCard Component
 * A reusable component for displaying AI influencer profile information
 *
 * @param {Object} props - Component props
 * @param {string} props.name - Influencer name
 * @param {string} props.bio - Influencer bio/description
 * @param {string} props.imageUrl - Profile image URL (optional)
 * @param {number} props.followers - Number of followers
 * @param {Function} props.onPress - Callback function when card is pressed
 * @returns {React.Component} ProfileCard component
 */
const ProfileCard = ({
  name = 'AI Influencer',
  bio = 'Your virtual content creator',
  imageUrl,
  followers = 0,
  onPress = () => {}
}) => {
  const displayImage = imageUrl || SAMPLE_PROFILE_PLACEHOLDER;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.card}>
        <Image source={{ uri: displayImage }} style={styles.profileImage} resizeMode="cover" />
        <View style={styles.content}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.bio} numberOfLines={2}>
            {bio}
          </Text>
          <Text style={styles.followers}>{followers.toLocaleString()} followers</Text>
        </View>
        <View style={styles.actionIndicator}>
          <Text style={styles.actionText}>→</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12
  },
  content: {
    flex: 1,
    paddingRight: 8
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4
  },
  bio: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    lineHeight: 20
  },
  followers: {
    fontSize: 12,
    color: '#007ACC',
    fontWeight: '600'
  },
  actionIndicator: {
    padding: 8
  },
  actionText: {
    fontSize: 18,
    color: '#007ACC',
    fontWeight: 'bold'
  }
});

export default ProfileCard;
