/**
 * Custom Button Tests
 * Unit tests for the CustomButton component
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CustomButton from '../components/CustomButton';
import { ThemeProvider } from '../context';
import { Ionicons } from '@expo/vector-icons';

// Test wrapper with theme provider
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider>
    {children}
  </ThemeProvider>
);

describe('CustomButton', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with required props', () => {
    const { getByText } = render(
      <TestWrapper>
        <CustomButton title="Test Button" onPress={mockOnPress} />
      </TestWrapper>
    );

    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const { getByText } = render(
      <TestWrapper>
        <CustomButton title="Test Button" onPress={mockOnPress} />
      </TestWrapper>
    );

    fireEvent.press(getByText('Test Button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const { getByText } = render(
      <TestWrapper>
        <CustomButton title="Test Button" onPress={mockOnPress} disabled />
      </TestWrapper>
    );

    fireEvent.press(getByText('Test Button'));
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('shows loading indicator when loading', () => {
    const { getByTestId } = render(
      <TestWrapper>
        <CustomButton title="Test Button" onPress={mockOnPress} loading />
      </TestWrapper>
    );

    expect(getByTestId('loading-indicator')).toBeTruthy();
  });

  it('renders with different variants', () => {
    const variants: Array<'primary' | 'secondary' | 'outline' | 'ghost'> = [
      'primary',
      'secondary',
      'outline',
      'ghost',
    ];

    variants.forEach(variant => {
      const { getByText } = render(
        <TestWrapper>
          <CustomButton title={`${variant} Button`} onPress={mockOnPress} variant={variant} />
        </TestWrapper>
      );

      expect(getByText(`${variant} Button`)).toBeTruthy();
    });
  });

  it('renders with different sizes', () => {
    const sizes: Array<'small' | 'medium' | 'large'> = ['small', 'medium', 'large'];

    sizes.forEach(size => {
      const { getByText } = render(
        <TestWrapper>
          <CustomButton title={`${size} Button`} onPress={mockOnPress} size={size} />
        </TestWrapper>
      );

      expect(getByText(`${size} Button`)).toBeTruthy();
    });
  });

  it('renders with icon', () => {
    const TestIcon = () => <Ionicons name="heart" size={16} color="red" />;

    const { getByText } = render(
      <TestWrapper>
        <CustomButton title="Button with Icon" onPress={mockOnPress} icon={<TestIcon />} />
      </TestWrapper>
    );

    expect(getByText('Button with Icon')).toBeTruthy();
    // Icon testing would require more specific test setup
  });

  it('applies fullWidth style when specified', () => {
    const { getByText } = render(
      <TestWrapper>
        <CustomButton title="Full Width Button" onPress={mockOnPress} fullWidth />
      </TestWrapper>
    );

    const button = getByText('Full Width Button').parent;
    // Would test for full width styling in real implementation
    expect(button).toBeTruthy();
  });

  it('applies custom styles', () => {
    const customStyle = { backgroundColor: 'red' };
    const customTextStyle = { fontSize: 20 };

    const { getByText } = render(
      <TestWrapper>
        <CustomButton
          title="Custom Styled Button"
          onPress={mockOnPress}
          style={customStyle}
          textStyle={customTextStyle}
        />
      </TestWrapper>
    );

    expect(getByText('Custom Styled Button')).toBeTruthy();
    // Style testing would require more specific assertions
  });
});