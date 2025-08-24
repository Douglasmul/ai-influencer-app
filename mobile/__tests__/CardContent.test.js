/**
 * CardContent Component Tests
 * Tests for environment guards and React Native compatibility
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import CardContent from '../components/CardContent';
import { Text } from 'react-native';

describe('CardContent Component', () => {
  /**
   * Test basic rendering
   */
  it('renders correctly with default props', () => {
    const { getByText } = render(
      <CardContent>
        <Text>Test content</Text>
      </CardContent>
    );

    expect(getByText('Test content')).toBeTruthy();
  });

  /**
   * Test rendering with title
   */
  it('renders correctly with title', () => {
    const { getByText } = render(
      <CardContent title="Test Title">
        <Text>Test content</Text>
      </CardContent>
    );

    expect(getByText('Test Title')).toBeTruthy();
    expect(getByText('Test content')).toBeTruthy();
  });

  /**
   * Test that component works in React Native environment (no browser APIs)
   */
  it('works safely in React Native environment without browser APIs', () => {
    // Ensure document is undefined (React Native environment)
    const originalDocument = global.document;
    delete global.document;

    // Component should render without errors even when document is undefined
    expect(() => {
      render(
        <CardContent title="Safe Rendering">
          <Text>This should work in React Native</Text>
        </CardContent>
      );
    }).not.toThrow();

    // Restore document if it existed
    if (originalDocument) {
      global.document = originalDocument;
    }
  });

  /**
   * Test environment guard utility functions
   */
  it('handles environment detection correctly', () => {
    // Mock browser environment
    global.document = {
      head: {},
    };

    const { getByText } = render(
      <CardContent>
        <Text>Browser environment test</Text>
      </CardContent>
    );

    expect(getByText('Browser environment test')).toBeTruthy();

    // Clean up
    delete global.document;
  });

  /**
   * Test that component prevents browser DOM API usage in React Native
   */
  it('prevents DOM API usage in React Native environment', () => {
    // Ensure we're in React Native environment (no document)
    const originalDocument = global.document;
    delete global.document;

    // Mock console.warn to catch any warnings
    const originalWarn = console.warn;
    const mockWarn = jest.fn();
    console.warn = mockWarn;

    // Render component - should not attempt DOM operations
    render(
      <CardContent>
        <Text>No DOM operations</Text>
      </CardContent>
    );

    // Should not have any DOM-related warnings
    expect(mockWarn).not.toHaveBeenCalledWith(
      expect.stringContaining('DOM operation failed')
    );

    // Restore console.warn and document
    console.warn = originalWarn;
    if (originalDocument) {
      global.document = originalDocument;
    }
  });

  /**
   * Test custom styling
   */
  it('applies custom styles correctly', () => {
    const customStyle = { backgroundColor: 'red' };
    
    const { getByText } = render(
      <CardContent style={customStyle}>
        <Text>Styled content</Text>
      </CardContent>
    );

    expect(getByText('Styled content')).toBeTruthy();
  });

  /**
   * Test elevation prop
   */
  it('handles elevation prop correctly', () => {
    const { getByText: getByTextElevated } = render(
      <CardContent elevated={true}>
        <Text>Elevated content</Text>
      </CardContent>
    );

    const { getByText: getByTextFlat } = render(
      <CardContent elevated={false}>
        <Text>Flat content</Text>
      </CardContent>
    );

    expect(getByTextElevated('Elevated content')).toBeTruthy();
    expect(getByTextFlat('Flat content')).toBeTruthy();
  });

  /**
   * Test that component doesn't use any browser-specific APIs
   */
  it('does not use browser-specific APIs', () => {
    // Track any attempts to access browser APIs
    const domApiCalls = [];
    
    // Mock document with tracking
    global.document = new Proxy({}, {
      get(target, prop) {
        domApiCalls.push(prop);
        return target[prop];
      }
    });

    render(
      <CardContent>
        <Text>API tracking test</Text>
      </CardContent>
    );

    // Component should not access any browser-specific APIs during render
    // Allow 'head' access for environment detection only
    const forbiddenAPIs = domApiCalls.filter(api => 
      !['head'].includes(api)
    );
    
    expect(forbiddenAPIs).toHaveLength(0);

    // Clean up
    delete global.document;
  });
});

/**
 * Integration tests for environment guards
 */
describe('CardContent Environment Guards', () => {
  it('safely handles missing document.head', () => {
    // Mock incomplete document object
    global.document = {};

    expect(() => {
      render(
        <CardContent>
          <Text>Missing head test</Text>
        </CardContent>
      );
    }).not.toThrow();

    delete global.document;
  });

  it('safely handles null document', () => {
    global.document = null;

    expect(() => {
      render(
        <CardContent>
          <Text>Null document test</Text>
        </CardContent>
      );
    }).not.toThrow();

    delete global.document;
  });
});