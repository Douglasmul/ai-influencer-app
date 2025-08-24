# Shared Components

This directory contains shared React components for the AI Influencer App.

## Components

### CardContent

A reusable component for displaying card content with dynamic styling. This component safely injects CSS styles into the document head with proper guards for mobile and Termux environments.

#### Features

- Safe style injection with document.head availability checks
- Graceful fallback when DOM is undefined or incomplete
- Automatic cleanup on component unmount
- Support for custom styling and CSS classes
- Mobile and Termux environment compatibility

#### Usage

```jsx
import { CardContent } from './components';

// Basic usage
<CardContent>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</CardContent>

// With custom class
<CardContent className="highlighted">
  <p>This card will have highlighted styling</p>
</CardContent>

// With inline styles
<CardContent style={{ backgroundColor: '#f0f8ff' }}>
  <p>Custom styled card</p>
</CardContent>
```

#### Fix Applied

The component now includes defensive programming to handle environments where `document` or `document.head` may be undefined:

```javascript
// Before (problematic):
if (!document.head.contains(style)) {
  document.head.appendChild(style);
}

// After (safe):
if (typeof document !== 'undefined' && document.head && !document.head.contains(style)) {
  document.head.appendChild(style);
}
```

This fix prevents runtime errors like "Cannot read property 'contains' of undefined" in mobile and Termux environments.

#### Testing

Run tests with:

```bash
cd components
npm test
```

The test suite includes scenarios for:
- Normal browser environments
- Environments where `document` is undefined
- Environments where `document.head` is undefined
- Style injection safety checks

## Development

### Adding New Components

1. Create the component file in this directory
2. Add proper TypeScript/PropTypes definitions
3. Include defensive programming for environment compatibility
4. Add comprehensive tests
5. Update the index.js exports
6. Document usage in this README