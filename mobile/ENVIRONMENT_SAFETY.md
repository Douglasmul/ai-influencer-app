# Mobile Environment Safety Guide

## Overview

This guide explains how to prevent browser DOM API usage in React Native environments to avoid runtime errors like the one mentioned in the problem statement: `document.head.contains(style)` causing crashes in mobile/Termux environments.

## The Problem

Browser DOM APIs (`document`, `window`, etc.) are not available in React Native environments. Using them directly can cause runtime errors such as:
- `Cannot read properties of undefined (reading 'head')`
- `document is not defined`
- `window is not defined`

## Solution: Environment Guards

We've implemented a comprehensive environment guard system to prevent these issues.

### Key Components

1. **Environment Guards Utility** (`utils/environmentGuards.ts`)
2. **CardContent Component** - Example of safe component implementation
3. **ESLint Rules** - Prevent browser API usage at development time
4. **Comprehensive Tests** - Ensure guards work correctly

## Usage

### Environment Detection

```javascript
import { 
  isBrowserEnvironment, 
  isReactNativeEnvironment,
  getEnvironmentInfo 
} from '../utils/environmentGuards';

// Check environment
if (isBrowserEnvironment()) {
  // Browser-specific code
} else if (isReactNativeEnvironment()) {
  // React Native-specific code
}

// Get detailed environment info
const envInfo = getEnvironmentInfo();
console.log('Environment:', envInfo);
```

### Safe DOM Operations

```javascript
import { 
  safeDOMOperation, 
  safeDocumentHeadOperation,
  safeInjectStyles 
} from '../utils/environmentGuards';

// Safe DOM manipulation
const result = safeDOMOperation(
  () => {
    // Browser DOM code here
    const element = document.createElement('div');
    return element;
  },
  () => {
    // React Native fallback
    console.log('DOM operation skipped in React Native');
    return null;
  }
);

// Safe document.head operations
safeDocumentHeadOperation(
  () => {
    // This was the problematic code:
    const style = document.createElement('style');
    if (document.head && !document.head.contains(style)) {
      document.head.appendChild(style);
    }
  },
  () => {
    // React Native fallback - styles handled via StyleSheet
    return false;
  }
);

// Safe style injection
safeInjectStyles('.my-class { color: red; }', 'my-styles');
```

### React Hook for Environment

```javascript
import { useEnvironment } from '../utils/environmentGuards';

const MyComponent = () => {
  const env = useEnvironment();
  
  return (
    <View>
      <Text>Browser: {env.isBrowser ? 'Yes' : 'No'}</Text>
      <Text>React Native: {env.isReactNative ? 'Yes' : 'No'}</Text>
    </View>
  );
};
```

## ESLint Protection

Our ESLint configuration prevents browser API usage:

```json
{
  "rules": {
    "no-restricted-globals": [
      "error",
      {
        "name": "document",
        "message": "Use environment guards from utils/environmentGuards instead of direct DOM access in React Native"
      },
      {
        "name": "window", 
        "message": "Use environment guards from utils/environmentGuards instead of direct window access in React Native"
      }
    ]
  }
}
```

### Prohibited Patterns

The following will trigger ESLint errors:

```javascript
// ❌ Direct DOM access
const element = document.createElement('div');
const head = document.head;
const found = document.getElementById('test');

// ❌ Direct window access  
const width = window.innerWidth;
```

### Allowed Patterns

```javascript
// ✅ Using environment guards
import { safeDOMOperation } from '../utils/environmentGuards';

const element = safeDOMOperation(
  () => document.createElement('div'),
  () => null
);

// ✅ React Native APIs
import { Dimensions } from 'react-native';
const { width } = Dimensions.get('window'); // This is React Native, not browser
```

## Testing

All environment guards are thoroughly tested:

```bash
npm test environmentGuards.test.js
npm test CardContent.test.js
```

Tests cover:
- Environment detection in different scenarios
- Safe operation execution and fallbacks
- Error handling
- Specific prevention of `document.head.contains` errors

## Best Practices

1. **Always use environment guards** when you need browser-specific functionality
2. **Provide meaningful fallbacks** for React Native environments
3. **Test components** in different environments
4. **Use React Native APIs** instead of browser APIs when possible
5. **Follow ESLint warnings** - they prevent runtime errors

## Component Example: CardContent

```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { safeDOMOperation } from '../utils/environmentGuards';

const CardContent = ({ children, title }) => {
  React.useEffect(() => {
    // Safe browser-specific operations
    safeDOMOperation(() => {
      // Browser code that would cause errors in React Native
      const style = document.createElement('style');
      if (document.head && !document.head.contains(style)) {
        document.head.appendChild(style);
      }
    });
  }, []);

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.content}>{children}</View>
    </View>
  );
};
```

## Migration Checklist

When adding new components or updating existing ones:

- [ ] Check for direct `document` or `window` usage
- [ ] Replace with environment guards where needed
- [ ] Add tests for environment safety
- [ ] Run ESLint to catch violations
- [ ] Test in React Native environment
- [ ] Provide meaningful fallbacks

## Error Prevention

This system prevents the specific error mentioned in the original issue:
- `document.head.contains(style)` in mobile/Termux environments
- Any other browser DOM API usage in React Native
- Runtime crashes due to undefined browser objects

## Support

For questions about environment guards or mobile safety:
1. Check this documentation
2. Review the test files for examples
3. Run ESLint to identify issues
4. Use the environment detection utilities for debugging