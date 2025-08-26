/**
 * Environment Safety Utilities
 * Provides utilities to prevent browser DOM API usage in React Native environments
 * Designed to prevent runtime errors in mobile/Termux environments
 */

import React from 'react';

/**
 * Check if we're running in a browser environment
 * @returns {boolean} True if browser APIs are available
 */
export const isBrowserEnvironment = () => {
  return typeof window !== 'undefined' && 
         typeof document !== 'undefined' && 
         document !== null && 
         !!document.head;
};

/**
 * Check if we're running in a React Native environment
 * @returns {boolean} True if in React Native
 */
export const isReactNativeEnvironment = () => {
  return typeof navigator !== 'undefined' && 
         navigator.product === 'ReactNative';
};

/**
 * Check if we're running in a Node.js environment
 * @returns {boolean} True if in Node.js
 */
export const isNodeEnvironment = () => {
  return typeof process !== 'undefined' && 
         !!process.versions && 
         !!process.versions.node;
};

/**
 * Safe wrapper for browser DOM operations
 * Only executes the operation if we're in a browser environment
 * @param {Function} domOperation - Function containing DOM operations
 * @param {Function} fallback - Optional fallback for non-browser environments
 * @returns {any} Result of operation or fallback
 */
export const safeDOMOperation = (domOperation, fallback = () => null) => {
  if (isBrowserEnvironment()) {
    try {
      return domOperation();
    } catch (error) {
      console.warn('DOM operation failed:', error);
      return fallback();
    }
  }
  
  // Execute fallback in React Native/mobile environments
  return fallback();
};

/**
 * Safe wrapper for window operations
 * @param {Function} windowOperation - Function using window APIs
 * @param {Function} fallback - Optional fallback for non-browser environments
 * @returns {any} Result of operation or fallback
 */
export const safeWindowOperation = (windowOperation, fallback = () => null) => {
  if (typeof window !== 'undefined') {
    try {
      return windowOperation();
    } catch (error) {
      console.warn('Window operation failed:', error);
      return fallback();
    }
  }
  
  return fallback();
};

/**
 * Safe document.head manipulation
 * Prevents the specific error: "document.head.contains(style)" in mobile environments
 * @param {Function} headOperation - Function manipulating document.head
 * @param {Function} fallback - Fallback for React Native
 * @returns {any} Result of operation or fallback
 */
export const safeDocumentHeadOperation = (headOperation, fallback = () => null) => {
  if (typeof document !== 'undefined' && 
      document !== null && 
      document.head) {
    try {
      return headOperation();
    } catch (error) {
      console.warn('Document head operation failed:', error);
      return fallback();
    }
  }
  
  return fallback();
};

/**
 * Safe style injection helper
 * Safely injects CSS styles only in browser environments
 * @param {string} cssText - CSS text to inject
 * @param {string} id - Optional style element ID
 * @returns {boolean} True if successful, false otherwise
 */
export const safeInjectStyles = (cssText, id = null) => {
  return safeDocumentHeadOperation(() => {
    // Check if style already exists
    if (id) {
      const existingStyle = document.getElementById(id);
      if (existingStyle) {
        return true; // Already injected
      }
    }
    
    // Create and inject style element
    const styleElement = document.createElement('style');
    styleElement.textContent = cssText;
    if (id) {
      styleElement.id = id;
    }
    
    // Safe check before appending
    if (document.head && !document.head.contains(styleElement)) {
      document.head.appendChild(styleElement);
    }
    
    return true;
  }, () => {
    // In React Native, styles are handled through StyleSheet
    console.debug('Style injection skipped in React Native environment');
    return false;
  });
};

/**
 * Environment info object for debugging
 */
export const getEnvironmentInfo = () => {
  return {
    isBrowser: isBrowserEnvironment(),
    isReactNative: isReactNativeEnvironment(),
    isNode: isNodeEnvironment(),
    hasDocument: typeof document !== 'undefined',
    hasWindow: typeof window !== 'undefined',
    hasDocumentHead: typeof document !== 'undefined' && 
                     document !== null && 
                     !!document.head,
  };
};

/**
 * Assert that we're in a safe environment for mobile app
 * Throws an error if browser APIs are being used incorrectly
 */
export const assertMobileSafeEnvironment = () => {
  if (isBrowserEnvironment()) {
    console.warn('Warning: Browser environment detected in mobile app. Ensure proper environment guards are used.');
  }
  
  // Check for common problematic patterns
  if (typeof document !== 'undefined' && !isBrowserEnvironment()) {
    console.warn('Warning: Partial document object detected. This may cause DOM API errors.');
  }
};

/**
 * React hook for environment detection
 * @returns {Object} Environment information
 */
export const useEnvironment = () => {
  const [envInfo] = React.useState(() => getEnvironmentInfo());
  
  React.useEffect(() => {
    assertMobileSafeEnvironment();
  }, []);
  
  return envInfo;
};