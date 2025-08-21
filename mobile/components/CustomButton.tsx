/**
 * Custom Button Component
 * Reusable button component with multiple variants and themes
 * Supports primary, secondary, outline, and ghost button styles
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../context';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'small' | 'medium' | 'large';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Custom Button Component
 * A flexible, themed button component with multiple variants and states
 * 
 * @param title - Button text
 * @param onPress - Press handler function
 * @param variant - Button style variant
 * @param size - Button size
 * @param disabled - Whether button is disabled
 * @param loading - Whether to show loading indicator
 * @param style - Additional button styles
 * @param textStyle - Additional text styles
 * @param icon - Optional icon element
 * @param fullWidth - Whether button should take full width
 * @returns Custom button component
 */
const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  icon,
  fullWidth = false,
}) => {
  const { theme } = useTheme();

  /**
   * Get button styles based on variant and theme
   */
  const getButtonStyle = (): ViewStyle[] => {
    const baseStyle = [styles.button, styles[size]];
    
    if (fullWidth) {
      baseStyle.push(styles.fullWidth);
    }

    switch (variant) {
      case 'primary':
        baseStyle.push({
          backgroundColor: disabled ? theme.colors.border : theme.colors.primary,
        });
        break;
      case 'secondary':
        baseStyle.push({
          backgroundColor: disabled ? theme.colors.border : theme.colors.secondary,
        });
        break;
      case 'outline':
        baseStyle.push({
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: disabled ? theme.colors.border : theme.colors.primary,
        });
        break;
      case 'ghost':
        baseStyle.push({
          backgroundColor: 'transparent',
        });
        break;
    }

    if (style) {
      baseStyle.push(style);
    }

    return baseStyle;
  };

  /**
   * Get text styles based on variant and theme
   */
  const getTextStyle = (): TextStyle[] => {
    const baseTextStyle = [theme.typography.body, styles.buttonText];

    switch (variant) {
      case 'primary':
      case 'secondary':
        baseTextStyle.push({
          color: disabled ? theme.colors.textSecondary : '#fff',
          fontWeight: '600',
        });
        break;
      case 'outline':
      case 'ghost':
        baseTextStyle.push({
          color: disabled ? theme.colors.textSecondary : theme.colors.primary,
          fontWeight: '600',
        });
        break;
    }

    if (textStyle) {
      baseTextStyle.push(textStyle);
    }

    return baseTextStyle;
  };

  /**
   * Get loading indicator color based on variant
   */
  const getLoadingColor = (): string => {
    switch (variant) {
      case 'primary':
      case 'secondary':
        return '#fff';
      case 'outline':
      case 'ghost':
      default:
        return theme.colors.primary;
    }
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getLoadingColor()} testID="loading-indicator" />
      ) : (
        <>
          {icon && icon}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

/**
 * Component styles
 */
const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    gap: 8,
  },
  small: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    minHeight: 32,
  },
  medium: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },
  large: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    minHeight: 52,
  },
  fullWidth: {
    width: '100%',
  },
  buttonText: {
    textAlign: 'center',
  },
});

export default CustomButton;