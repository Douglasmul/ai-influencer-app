/**
 * Animated Components
 * Simple animation components using React Native's Animated API
 * Provides fade-in, slide-in, and pulse animations
 */

import React, { useEffect, useRef } from 'react';
import {
  Animated,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface FadeInViewProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  style?: ViewStyle;
}

/**
 * Fade In Animation Component
 * Smoothly fades in child components when mounted
 * 
 * @param children - Child components to animate
 * @param duration - Animation duration in milliseconds
 * @param delay - Delay before animation starts
 * @param style - Additional styles
 * @returns Animated fade-in component
 */
export const FadeInView: React.FC<FadeInViewProps> = ({
  children,
  duration = 500,
  delay = 0,
  style,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration,
      delay,
      useNativeDriver: true,
    }).start();
  }, [opacity, duration, delay]);

  return (
    <Animated.View style={[style, { opacity }]}>
      {children}
    </Animated.View>
  );
};

interface SlideInViewProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  duration?: number;
  delay?: number;
  distance?: number;
  style?: ViewStyle;
}

/**
 * Slide In Animation Component
 * Slides in child components from specified direction
 * 
 * @param children - Child components to animate
 * @param direction - Direction to slide from
 * @param duration - Animation duration in milliseconds
 * @param delay - Delay before animation starts
 * @param distance - Distance to slide from
 * @param style - Additional styles
 * @returns Animated slide-in component
 */
export const SlideInView: React.FC<SlideInViewProps> = ({
  children,
  direction = 'left',
  duration = 500,
  delay = 0,
  distance = 100,
  style,
}) => {
  const slideAnim = useRef(new Animated.Value(distance)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration,
      delay,
      useNativeDriver: true,
    }).start();
  }, [slideAnim, duration, delay]);

  const getTransform = () => {
    switch (direction) {
      case 'left':
        return [{ translateX: slideAnim }];
      case 'right':
        return [{ translateX: Animated.multiply(slideAnim, -1) }];
      case 'up':
        return [{ translateY: slideAnim }];
      case 'down':
        return [{ translateY: Animated.multiply(slideAnim, -1) }];
      default:
        return [{ translateX: slideAnim }];
    }
  };

  return (
    <Animated.View style={[style, { transform: getTransform() }]}>
      {children}
    </Animated.View>
  );
};

interface PulseViewProps {
  children: React.ReactNode;
  scale?: number;
  duration?: number;
  style?: ViewStyle;
}

/**
 * Pulse Animation Component
 * Continuously pulses child components with scale animation
 * 
 * @param children - Child components to animate
 * @param scale - Maximum scale value
 * @param duration - Animation duration in milliseconds
 * @param style - Additional styles
 * @returns Animated pulse component
 */
export const PulseView: React.FC<PulseViewProps> = ({
  children,
  scale = 1.1,
  duration = 1000,
  style,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = () => {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: scale,
          duration: duration / 2,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: duration / 2,
          useNativeDriver: true,
        }),
      ]).start(pulse);
    };

    pulse();
  }, [pulseAnim, scale, duration]);

  return (
    <Animated.View style={[style, { transform: [{ scale: pulseAnim }] }]}>
      {children}
    </Animated.View>
  );
};

interface AnimatedTextProps {
  children: string;
  style?: TextStyle;
  typewriterEffect?: boolean;
  typewriterDelay?: number;
}

/**
 * Animated Text Component
 * Text with optional typewriter effect
 * 
 * @param children - Text content
 * @param style - Text styles
 * @param typewriterEffect - Enable typewriter animation
 * @param typewriterDelay - Delay between characters
 * @returns Animated text component
 */
export const AnimatedText: React.FC<AnimatedTextProps> = ({
  children,
  style,
  typewriterEffect = false,
  typewriterDelay = 50,
}) => {
  const [displayText, setDisplayText] = React.useState(typewriterEffect ? '' : children);

  useEffect(() => {
    if (!typewriterEffect) {
      return undefined;
    }

    let index = 0;
    const timer = setInterval(() => {
      if (index < children.length) {
        setDisplayText(children.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, typewriterDelay);

    return () => {
      clearInterval(timer);
    };
  }, [children, typewriterEffect, typewriterDelay]);

  return (
    <Animated.Text style={style}>
      {displayText}
    </Animated.Text>
  );
};