/**
 * Settings Screen Component
 * User preferences, app configuration, and account management
 * Features theme toggle, notification settings, and account options
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useApp } from '../context';
import { useAuth } from '../hooks';
import { NavigationParams } from '../types';
import CustomButton from '../components/CustomButton';

type SettingsScreenNavigationProp = StackNavigationProp<NavigationParams, 'Settings'>;

interface SettingsScreenProps {
  navigation: SettingsScreenNavigationProp;
}

/**
 * Settings Screen Component
 * Comprehensive settings and preferences management interface
 * 
 * @param navigation - Navigation object for screen transitions
 * @returns Settings screen component
 */
const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { theme, isDark, toggleTheme, themeMode, setThemeMode } = useTheme();
  const { user } = useApp();
  const { logout } = useAuth();
  
  // Local state for settings
  const [notifications, setNotifications] = useState(true);
  const [analytics, setAnalytics] = useState(true);
  const [autoSync, setAutoSync] = useState(false);
  const [biometrics, setBiometrics] = useState(false);

  /**
   * Handle theme mode selection
   * @param mode - Theme mode to set
   */
  const handleThemeModeChange = (mode: 'light' | 'dark' | 'system') => {
    setThemeMode(mode);
  };

  /**
   * Handle logout confirmation
   */
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            await logout();
            // Navigation to login screen would happen here
          }
        },
      ]
    );
  };

  /**
   * Handle account deletion
   */
  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            console.log('Account deletion requested');
            // Implement account deletion logic
          }
        },
      ]
    );
  };

  /**
   * Handle data export
   */
  const handleExportData = () => {
    console.log('Data export requested');
    // TODO: Implement data export functionality
    Alert.alert('Export Data', 'Your data export will be sent to your email address.');
  };

  /**
   * Handle privacy policy navigation
   */
  const handlePrivacyPolicy = () => {
    console.log('Privacy policy navigation');
    // TODO: Navigate to privacy policy screen or open web view
  };

  /**
   * Handle terms of service navigation
   */
  const handleTermsOfService = () => {
    console.log('Terms of service navigation');
    // TODO: Navigate to terms screen or open web view
  };

  /**
   * Handle support contact
   */
  const handleSupport = () => {
    console.log('Support contact requested');
    // TODO: Open email client or support form
  };

  const styles = createStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* User Profile Section */}
        {user && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <View style={styles.profileCard}>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{user.name}</Text>
                <Text style={styles.profileEmail}>{user.email}</Text>
                <Text style={styles.profileSubscription}>
                  {user.subscription?.toUpperCase() || 'FREE'} Plan
                </Text>
              </View>
              <TouchableOpacity style={styles.editButton}>
                <Ionicons name="pencil" size={20} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Theme</Text>
            <View style={styles.themeSelector}>
              {(['light', 'dark', 'system'] as const).map((mode) => (
                <TouchableOpacity
                  key={mode}
                  style={[
                    styles.themeButton,
                    themeMode === mode && styles.themeButtonActive,
                  ]}
                  onPress={() => handleThemeModeChange(mode)}
                >
                  <Text
                    style={[
                      styles.themeButtonText,
                      themeMode === mode && styles.themeButtonTextActive,
                    ]}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Push Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive updates about your influencers
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={notifications ? '#fff' : theme.colors.textSecondary}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Analytics Reports</Text>
              <Text style={styles.settingDescription}>
                Weekly performance summaries
              </Text>
            </View>
            <Switch
              value={analytics}
              onValueChange={setAnalytics}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={analytics ? '#fff' : theme.colors.textSecondary}
            />
          </View>
        </View>

        {/* Privacy & Security Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Security</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Auto Sync</Text>
              <Text style={styles.settingDescription}>
                Automatically sync data across devices
              </Text>
            </View>
            <Switch
              value={autoSync}
              onValueChange={setAutoSync}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={autoSync ? '#fff' : theme.colors.textSecondary}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Biometric Authentication</Text>
              <Text style={styles.settingDescription}>
                Use fingerprint or face ID to unlock app
              </Text>
            </View>
            <Switch
              value={biometrics}
              onValueChange={setBiometrics}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={biometrics ? '#fff' : theme.colors.textSecondary}
            />
          </View>

          <TouchableOpacity style={styles.actionItem} onPress={handleExportData}>
            <Ionicons name="download" size={20} color={theme.colors.primary} />
            <Text style={styles.actionLabel}>Export My Data</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <TouchableOpacity style={styles.actionItem} onPress={handleSupport}>
            <Ionicons name="help-circle" size={20} color={theme.colors.primary} />
            <Text style={styles.actionLabel}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={handlePrivacyPolicy}>
            <Ionicons name="shield-checkmark" size={20} color={theme.colors.primary} />
            <Text style={styles.actionLabel}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={handleTermsOfService}>
            <Ionicons name="document-text" size={20} color={theme.colors.primary} />
            <Text style={styles.actionLabel}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Account Actions */}
        <View style={styles.section}>
          <CustomButton
            title="Logout"
            onPress={handleLogout}
            variant="outline"
            style={styles.logoutButton}
          />
          
          <CustomButton
            title="Delete Account"
            onPress={handleDeleteAccount}
            variant="outline"
            style={[styles.deleteButton, { borderColor: theme.colors.error }]}
            textStyle={{ color: theme.colors.error }}
          />
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>AI Influencer App v1.0.0</Text>
          <Text style={styles.versionSubtext}>Build 2024.01</Text>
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
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: 12,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  profileEmail: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  profileSubscription: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  editButton: {
    padding: theme.spacing.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xs,
    padding: theme.spacing.md,
    borderRadius: 8,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs / 2,
  },
  settingDescription: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  themeSelector: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
  },
  themeButton: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: 16,
    backgroundColor: theme.colors.border,
  },
  themeButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  themeButtonText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  themeButtonTextActive: {
    color: '#fff',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xs,
    padding: theme.spacing.md,
    borderRadius: 8,
  },
  actionLabel: {
    ...theme.typography.body,
    color: theme.colors.text,
    flex: 1,
    marginLeft: theme.spacing.sm,
  },
  logoutButton: {
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  deleteButton: {
    marginHorizontal: theme.spacing.md,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
  },
  versionText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  versionSubtext: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
});

export default SettingsScreen;