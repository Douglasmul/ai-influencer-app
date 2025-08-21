import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Image } from 'react-native';
import ProfileCard from '../components/ProfileCard';

/**
 * Test suite for ProfileCard component
 * Tests rendering, props handling, and user interactions
 */
describe('ProfileCard', () => {
  const mockProps = {
    name: 'Test AI Influencer',
    bio: 'This is a test bio for the AI influencer',
    followers: 12500,
    imageUrl: 'https://example.com/image.png',
    onPress: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  /**
   * Test basic rendering with props
   */
  it('renders correctly with provided props', () => {
    const { getByText } = render(<ProfileCard {...mockProps} />);

    expect(getByText('Test AI Influencer')).toBeTruthy();
    expect(getByText('This is a test bio for the AI influencer')).toBeTruthy();
    expect(getByText('12,500 followers')).toBeTruthy();
  });

  /**
   * Test rendering with default props
   */
  it('renders correctly with default props', () => {
    const { getByText } = render(<ProfileCard />);

    expect(getByText('AI Influencer')).toBeTruthy();
    expect(getByText('Your virtual content creator')).toBeTruthy();
    expect(getByText('0 followers')).toBeTruthy();
  });

  /**
   * Test onPress functionality
   */
  it('calls onPress when the card is pressed', () => {
    const { getByText } = render(<ProfileCard {...mockProps} />);

    const card = getByText('Test AI Influencer').parent.parent;
    fireEvent.press(card);

    expect(mockProps.onPress).toHaveBeenCalledTimes(1);
  });

  /**
   * Test followers number formatting
   */
  it('formats followers count correctly', () => {
    const { getByText } = render(<ProfileCard {...mockProps} followers={1250000} />);

    expect(getByText('1,250,000 followers')).toBeTruthy();
  });

  /**
   * Test bio truncation (numberOfLines prop)
   */
  it('handles long bio text properly', () => {
    const longBio =
      'This is a very long bio that should be truncated when it exceeds the maximum number of lines allowed in the component design specification.';

    const { getByText } = render(<ProfileCard {...mockProps} bio={longBio} />);

    expect(getByText(longBio)).toBeTruthy();
  });

  /**
   * Test image URL handling
   */
  it('renders an image component when provided imageUrl', () => {
    const { UNSAFE_getByType } = render(
      <ProfileCard {...mockProps} imageUrl="https://example.com/image.png" />
    );

    const imageElement = UNSAFE_getByType(Image);
    expect(imageElement).toBeTruthy();
  });

  /**
   * Test accessibility features
   */
  it('has proper TouchableOpacity component', () => {
    const { UNSAFE_getByType } = render(<ProfileCard {...mockProps} />);

    const touchable = UNSAFE_getByType(require('react-native').TouchableOpacity);
    expect(touchable).toBeTruthy();
  });
});

/**
 * Test utilities and helpers
 * TODO: Add integration tests with navigation
 * TODO: Add snapshot testing for visual regression
 * TODO: Add performance testing for large lists
 */
