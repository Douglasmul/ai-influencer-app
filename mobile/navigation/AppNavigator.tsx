/**
 * App Navigator Component
 * Main navigation structure combining stack and tab navigation
 * Handles routing between all app screens with proper navigation flow
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useTheme } from '../context';
import { NavigationParams } from '../types';

// Import navigators and screens
import TabNavigator from './TabNavigator';
import DetailsScreen from '../screens/DetailsScreen';
import InfluencerProfileScreen from '../screens/InfluencerProfileScreen';

const Stack = createStackNavigator<NavigationParams>();

/**
 * Main App Navigator component
 * Sets up the navigation hierarchy with tab navigation as the main flow
 * and stack navigation for detailed screens
 * 
 * @returns Stack Navigator component with tab navigation as home
 */
const AppNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerBackTitleVisible: false,
      }}
    >
      {/* Main Tab Navigation */}
      <Stack.Screen
        name="Home"
        component={TabNavigator}
        options={{
          headerShown: false, // Tab navigator handles its own headers
        }}
      />
      
      {/* Detail Screens */}
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Influencer Details',
          headerBackTitleVisible: false,
        }}
      />
      
      <Stack.Screen
        name="InfluencerProfile"
        component={InfluencerProfileScreen}
        options={{
          title: 'Profile',
          headerBackTitleVisible: false,
        }}
      />

      {/* Analytics and Settings are now in tabs, but keeping these for deep linking */}
      <Stack.Screen
        name="Analytics"
        component={DetailsScreen} // Placeholder - analytics is in tabs
        options={{
          title: 'Analytics',
          headerBackTitleVisible: false,
        }}
      />
      
      <Stack.Screen
        name="Settings"
        component={DetailsScreen} // Placeholder - settings is in tabs
        options={{
          title: 'Settings',
          headerBackTitleVisible: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
