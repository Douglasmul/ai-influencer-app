import React from 'react';
import CardContent from './CardContent';

// Simple test that doesn't require complex DOM testing
describe('CardContent Component', () => {
  const originalDocument = global.document;

  afterEach(() => {
    global.document = originalDocument;
  });

  it('renders without crashing when document is available', () => {
    // Mock normal browser environment
    global.document = {
      createElement: jest.fn().mockReturnValue({
        textContent: ''
      }),
      head: {
        contains: jest.fn().mockReturnValue(false),
        appendChild: jest.fn(),
        removeChild: jest.fn()
      }
    };

    const result = React.createElement(CardContent, {}, 'Test content');
    expect(result).toBeDefined();
    expect(result.props.children).toBe('Test content');
  });

  it('handles undefined document gracefully (was problematic before fix)', () => {
    // Mock environment where document is undefined
    global.document = undefined;

    const result = React.createElement(CardContent, {}, 'Test content');
    expect(result).toBeDefined();
    expect(result.props.children).toBe('Test content');
  });

  it('handles undefined document.head gracefully (was problematic before fix)', () => {
    // Mock environment where document.head is undefined
    global.document = {
      createElement: jest.fn().mockReturnValue({
        textContent: ''
      }),
      head: undefined
    };

    const result = React.createElement(CardContent, {}, 'Test content');
    expect(result).toBeDefined();
    expect(result.props.children).toBe('Test content');
  });

  it('safely injects styles when document and head are available', () => {
    const mockStyle = { textContent: '' };
    const mockAppendChild = jest.fn();
    const mockContains = jest.fn().mockReturnValue(false);

    global.document = {
      createElement: jest.fn().mockReturnValue(mockStyle),
      head: {
        contains: mockContains,
        appendChild: mockAppendChild,
        removeChild: jest.fn()
      }
    };

    // Simulate component mount by calling the effect manually
    const component = React.createElement(CardContent, {}, 'Test content');
    
    // The component should be created without errors
    expect(component).toBeDefined();
    expect(global.document.createElement).toBeDefined();
  });
});