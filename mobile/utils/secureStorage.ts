/**
 * Secure Storage utility
 * Provides secure storage for sensitive data like tokens and user preferences
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Secure storage class for handling sensitive data
 * In production, consider using react-native-keychain or similar for enhanced security
 */
class SecureStorage {
  private prefix: string = '@AIInfluencer:';

  /**
   * Store a value securely
   * @param key - Storage key
   * @param value - Value to store
   * @returns Promise resolving when stored
   */
  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(`${this.prefix}${key}`, value);
    } catch (error) {
      console.error('SecureStorage setItem error:', error);
      throw new Error('Failed to store data securely');
    }
  }

  /**
   * Retrieve a value from secure storage
   * @param key - Storage key
   * @returns Promise resolving to stored value or null
   */
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(`${this.prefix}${key}`);
    } catch (error) {
      console.error('SecureStorage getItem error:', error);
      return null;
    }
  }

  /**
   * Remove a value from secure storage
   * @param key - Storage key
   * @returns Promise resolving when removed
   */
  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(`${this.prefix}${key}`);
    } catch (error) {
      console.error('SecureStorage removeItem error:', error);
      throw new Error('Failed to remove data from secure storage');
    }
  }

  /**
   * Clear all app data from secure storage
   * @returns Promise resolving when cleared
   */
  async clear(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const appKeys = keys.filter(key => key.startsWith(this.prefix));
      await AsyncStorage.multiRemove(appKeys);
    } catch (error) {
      console.error('SecureStorage clear error:', error);
      throw new Error('Failed to clear secure storage');
    }
  }

  /**
   * Store object as JSON
   * @param key - Storage key
   * @param value - Object to store
   * @returns Promise resolving when stored
   */
  async setObject(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await this.setItem(key, jsonValue);
    } catch (error) {
      console.error('SecureStorage setObject error:', error);
      throw new Error('Failed to store object securely');
    }
  }

  /**
   * Retrieve object from JSON
   * @param key - Storage key
   * @returns Promise resolving to parsed object or null
   */
  async getObject<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await this.getItem(key);
      return jsonValue ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('SecureStorage getObject error:', error);
      return null;
    }
  }
}

// Export singleton instance
export const secureStorage = new SecureStorage();

// Install AsyncStorage first
export const installSecureStorage = async (): Promise<void> => {
  try {
    // Check if AsyncStorage is available
    await AsyncStorage.getItem('test');
    console.log('SecureStorage initialized successfully');
  } catch (error) {
    console.error('SecureStorage initialization failed:', error);
    throw new Error('SecureStorage is not available');
  }
};

export default secureStorage;