import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';

/**
 * Stack Navigator for the AI Influencer mobile app
 * Handles navigation between Home and Details screens
 */
const Stack = createStackNavigator();

/**
 * Main App Navigator component
 * Sets up the navigation stack with Home and Details screens
 * @returns {React.Component} Stack Navigator component
 */
const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007ACC'
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold'
        }
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'AI Influencer Hub',
          headerStyle: {
            backgroundColor: '#007ACC'
          }
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Influencer Details',
          headerBackTitleVisible: false
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
