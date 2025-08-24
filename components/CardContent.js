import React, { useEffect } from 'react';

/**
 * CardContent Component
 * A reusable component for displaying card content with dynamic styling
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render
 * @param {string} props.className - CSS class name for additional styling
 * @param {Object} props.style - Inline styles object
 * @returns {React.Component} CardContent component
 */
const CardContent = ({ children, className = '', style = {} }) => {
  useEffect(() => {
    // Guard against environments where document or document.head is undefined
    if (typeof document === 'undefined' || !document.head) {
      return;
    }

    // Create dynamic styles for the card content
    const style = document.createElement('style');
    style.textContent = `
      .card-content {
        padding: 16px;
        background: #ffffff;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        margin: 8px;
        transition: all 0.3s ease;
      }
      
      .card-content:hover {
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        transform: translateY(-2px);
      }
      
      .card-content.highlighted {
        border-left: 4px solid #007ACC;
        background: #f8f9ff;
      }
    `;

    // Safe style injection with proper checks
    if (typeof document !== 'undefined' && document.head && !document.head.contains(style)) {
      document.head.appendChild(style);
    }

    // Cleanup function to remove styles when component unmounts
    return () => {
      if (typeof document !== 'undefined' && document.head && document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  return (
    <div 
      className={`card-content ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default CardContent;