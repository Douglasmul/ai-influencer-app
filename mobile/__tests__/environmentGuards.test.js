/**
 * Environment Guards Tests
 * Tests for environment detection and browser API prevention utilities
 */

import {
  isBrowserEnvironment,
  isReactNativeEnvironment,
  isNodeEnvironment,
  safeDOMOperation,
  safeWindowOperation,
  safeDocumentHeadOperation,
  safeInjectStyles,
  getEnvironmentInfo,
  assertMobileSafeEnvironment,
} from '../utils/environmentGuards';

describe('Environment Guards', () => {
  let originalDocument;
  let originalWindow;
  let originalNavigator;
  let originalProcess;

  beforeEach(() => {
    // Store original values
    originalDocument = global.document;
    originalWindow = global.window;
    originalNavigator = global.navigator;
    originalProcess = global.process;
  });

  afterEach(() => {
    // Restore original values
    global.document = originalDocument;
    global.window = originalWindow;
    global.navigator = originalNavigator;
    global.process = originalProcess;
  });

  describe('Environment Detection', () => {
    it('detects browser environment correctly', () => {
      // Mock browser environment
      global.window = {};
      global.document = { head: {} };

      expect(isBrowserEnvironment()).toBe(true);
    });

    it('detects React Native environment correctly', () => {
      // Mock React Native environment
      delete global.document;
      delete global.window;
      global.navigator = { product: 'ReactNative' };

      expect(isReactNativeEnvironment()).toBe(true);
      expect(isBrowserEnvironment()).toBe(false);
    });

    it('detects Node.js environment correctly', () => {
      // Mock Node.js environment
      global.process = { versions: { node: '18.0.0' } };

      expect(isNodeEnvironment()).toBe(true);
    });

    it('handles missing document', () => {
      delete global.document;
      expect(isBrowserEnvironment()).toBe(false);
    });

    it('handles null document', () => {
      global.document = null;
      expect(isBrowserEnvironment()).toBe(false);
    });

    it('handles document without head', () => {
      global.document = {};
      expect(isBrowserEnvironment()).toBe(false);
    });
  });

  describe('Safe DOM Operations', () => {
    it('executes DOM operations in browser environment', () => {
      // Mock browser environment
      global.window = {};
      global.document = { head: {} };

      const mockOperation = jest.fn(() => 'dom result');
      const result = safeDOMOperation(mockOperation);

      expect(mockOperation).toHaveBeenCalled();
      expect(result).toBe('dom result');
    });

    it('skips DOM operations in React Native environment', () => {
      // Mock React Native environment
      delete global.document;
      delete global.window;

      const mockOperation = jest.fn();
      const fallback = jest.fn(() => 'fallback result');
      const result = safeDOMOperation(mockOperation, fallback);

      expect(mockOperation).not.toHaveBeenCalled();
      expect(fallback).toHaveBeenCalled();
      expect(result).toBe('fallback result');
    });

    it('handles DOM operation errors gracefully', () => {
      // Mock browser environment
      global.window = {};
      global.document = { head: {} };

      const errorOperation = jest.fn(() => {
        throw new Error('DOM error');
      });
      const fallback = jest.fn(() => 'error fallback');

      // Mock console.warn
      const originalWarn = console.warn;
      console.warn = jest.fn();

      const result = safeDOMOperation(errorOperation, fallback);

      expect(console.warn).toHaveBeenCalledWith('DOM operation failed:', expect.any(Error));
      expect(result).toBe('error fallback');

      // Restore console.warn
      console.warn = originalWarn;
    });
  });

  describe('Safe Window Operations', () => {
    it('executes window operations when window is available', () => {
      global.window = { location: { href: 'test' } };

      const windowOperation = jest.fn(() => 'window result');
      const result = safeWindowOperation(windowOperation);

      expect(windowOperation).toHaveBeenCalled();
      expect(result).toBe('window result');
    });

    it('skips window operations when window is not available', () => {
      delete global.window;

      const windowOperation = jest.fn();
      const fallback = jest.fn(() => 'no window');
      const result = safeWindowOperation(windowOperation, fallback);

      expect(windowOperation).not.toHaveBeenCalled();
      expect(fallback).toHaveBeenCalled();
      expect(result).toBe('no window');
    });
  });

  describe('Safe Document Head Operations', () => {
    it('executes head operations when document.head is available', () => {
      global.document = { head: {} };

      const headOperation = jest.fn(() => 'head result');
      const result = safeDocumentHeadOperation(headOperation);

      expect(headOperation).toHaveBeenCalled();
      expect(result).toBe('head result');
    });

    it('skips head operations when document.head is not available', () => {
      delete global.document;

      const headOperation = jest.fn();
      const fallback = jest.fn(() => 'no head');
      const result = safeDocumentHeadOperation(headOperation, fallback);

      expect(headOperation).not.toHaveBeenCalled();
      expect(fallback).toHaveBeenCalled();
      expect(result).toBe('no head');
    });

    it('prevents the specific document.head.contains error', () => {
      // This test specifically addresses the original problem statement
      delete global.document;

      const problematicOperation = () => {
        // This would normally cause: "Cannot read properties of undefined (reading 'head')"
        const style = document.createElement('style');
        return document.head.contains(style);
      };

      // Should not throw error when wrapped in safe operation
      expect(() => {
        safeDocumentHeadOperation(problematicOperation, () => false);
      }).not.toThrow();
    });
  });

  describe('Safe Style Injection', () => {
    it('injects styles in browser environment', () => {
      // Mock browser DOM
      const mockStyle = { id: null, textContent: null };
      const mockHead = { 
        contains: jest.fn(() => false),
        appendChild: jest.fn()
      };
      global.document = {
        head: mockHead,
        createElement: jest.fn(() => mockStyle),
        getElementById: jest.fn(() => null)
      };

      const result = safeInjectStyles('.test { color: red; }', 'test-style');

      expect(global.document.createElement).toHaveBeenCalledWith('style');
      expect(mockHead.appendChild).toHaveBeenCalledWith(mockStyle);
      expect(result).toBe(true);
    });

    it('skips style injection in React Native environment', () => {
      delete global.document;

      // Mock console.debug
      const originalDebug = console.debug;
      console.debug = jest.fn();

      const result = safeInjectStyles('.test { color: red; }');

      expect(console.debug).toHaveBeenCalledWith('Style injection skipped in React Native environment');
      expect(result).toBe(false);

      // Restore console.debug
      console.debug = originalDebug;
    });

    it('handles existing styles correctly', () => {
      const existingStyle = {};
      global.document = {
        head: {},
        getElementById: jest.fn(() => existingStyle)
      };

      const result = safeInjectStyles('.test { color: red; }', 'existing-style');
      expect(result).toBe(true);
    });
  });

  describe('Environment Info', () => {
    it('provides correct environment information', () => {
      // Mock React Native environment
      delete global.document;
      delete global.window;
      global.navigator = { product: 'ReactNative' };

      const info = getEnvironmentInfo();

      expect(info.isBrowser).toBe(false);
      expect(info.isReactNative).toBe(true);
      expect(info.hasDocument).toBe(false);
      expect(info.hasWindow).toBe(false);
      expect(info.hasDocumentHead).toBe(false);
    });
  });

  describe('Mobile Safety Assertions', () => {
    it('warns about browser environment in mobile app', () => {
      // Mock browser environment
      global.window = {};
      global.document = { head: {} };

      const originalWarn = console.warn;
      console.warn = jest.fn();

      assertMobileSafeEnvironment();

      expect(console.warn).toHaveBeenCalledWith(
        'Warning: Browser environment detected in mobile app. Ensure proper environment guards are used.'
      );

      console.warn = originalWarn;
    });

    it('warns about partial document object', () => {
      // Mock partial document (problematic scenario)
      global.document = {}; // document exists but no head

      const originalWarn = console.warn;
      console.warn = jest.fn();

      assertMobileSafeEnvironment();

      expect(console.warn).toHaveBeenCalledWith(
        'Warning: Partial document object detected. This may cause DOM API errors.'
      );

      console.warn = originalWarn;
    });
  });
});