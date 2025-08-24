import React from 'react';
import CardContent from './CardContent';

/**
 * Demo component to showcase CardContent usage
 */
const CardContentDemo = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>CardContent Component Demo</h1>
      <p>This demo shows the CardContent component working safely in different environments.</p>
      
      <CardContent>
        <h3>Welcome to AI Influencer App</h3>
        <p>This card demonstrates the fixed style injection that works safely in mobile and Termux environments.</p>
        <p>The component now includes proper guards for <code>document</code> and <code>document.head</code>.</p>
      </CardContent>

      <CardContent className="highlighted">
        <h3>Highlighted Card</h3>
        <p>This card shows the highlighted styling variant.</p>
        <ul>
          <li>✅ Safe document.head checking</li>
          <li>✅ Graceful fallback when DOM is undefined</li>
          <li>✅ Works in mobile/Termux environments</li>
          <li>✅ Proper cleanup on unmount</li>
        </ul>
      </CardContent>

      <CardContent style={{ backgroundColor: '#f0f8ff', border: '2px solid #007ACC' }}>
        <h3>Custom Styled Card</h3>
        <p>This card demonstrates custom inline styling combined with the component's built-in styles.</p>
        <p><strong>Fix Applied:</strong> The component now checks <code>typeof document !== 'undefined' && document.head</code> before attempting to inject styles.</p>
      </CardContent>
    </div>
  );
};

export default CardContentDemo;