/**
 * CardContent Component
 * A safe content display component with environment guards to prevent browser DOM API usage
 * Designed specifically for React Native mobile environments like Termux
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { safeDOMOperation, isBrowserEnvironment } from '../utils/environmentGuards';



/**
 * CardContent Component
 * A reusable content card component that safely handles styling
 * without using browser-specific DOM APIs
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Content to display
 * @param {string} props.title - Optional card title
 * @param {Object} props.style - Additional styles
 * @param {boolean} props.elevated - Whether to show elevation/shadow
 * @returns {React.Component} CardContent component
 */
const CardContent = ({
  children,
  title,
  style = {},
  elevated = true,
  ...props
}) => {
  // Example of how to safely handle any potential browser-specific styling
  React.useEffect(() => {
    // This would only run in browser environments, safely skipped in React Native
    safeDOMOperation(() => {
      // Example of browser-specific DOM manipulation that would be safely skipped
      // const style = document.createElement('style');
      // if (document.head && !document.head.contains(style)) {
      //   document.head.appendChild(style);
      // }
    });
  }, []);

  return (
    <View 
      style={[
        styles.container,
        elevated && styles.elevated,
        style
      ]}
      {...props}
    >
      {title && (
        <Text style={styles.title}>{title}</Text>
      )}
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    margin: 8,
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Android shadow
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  content: {
    flex: 1,
  },
});

export default CardContent;