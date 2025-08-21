/**
 * Error Boundary Component
 * Catches JavaScript errors anywhere in the child component tree and displays fallback UI
 * Provides error reporting and recovery options for better user experience
 */

import React, { Component, ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

/**
 * Error Boundary Component
 * React error boundary to catch and handle component errors gracefully
 * 
 * Features:
 * - Catches errors in child components
 * - Displays user-friendly error message
 * - Provides recovery options
 * - Optional error reporting
 * - Customizable fallback UI
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  /**
   * Static method to update state when an error occurs
   * @param error - The error that was thrown
   * @returns New state object
   */
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  /**
   * Called when an error occurs in child components
   * @param error - The error that was thrown
   * @param errorInfo - Additional error information
   */
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({
      error,
      errorInfo,
    });

    // Call optional error handler
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Log error for debugging
    console.error('Error Boundary caught an error:', error);
    console.error('Error Info:', errorInfo);

    // TODO: Send error to crash reporting service
    // Example: Sentry.captureException(error, { extra: errorInfo });
  }

  /**
   * Retry the failed operation by resetting error state
   */
  handleRetry = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  /**
   * Reload the app (in development, this just resets the error boundary)
   */
  handleReload = (): void => {
    // In production, you might want to restart the app
    // For now, just reset the error boundary
    this.handleRetry();
  };

  /**
   * Report the error to support or crash reporting service
   */
  handleReportError = (): void => {
    const { error, errorInfo } = this.state;
    
    // TODO: Implement error reporting
    console.log('Reporting error:', error?.message);
    console.log('Stack trace:', error?.stack);
    console.log('Component stack:', errorInfo?.componentStack);
    
    // Example: Send to analytics or crash reporting
    // Analytics.track('error_reported', {
    //   error: error?.message,
    //   stack: error?.stack,
    //   component_stack: errorInfo?.componentStack,
    // });
  };

  render(): ReactNode {
    const { hasError, error, errorInfo } = this.state;
    const { children, fallback } = this.props;

    if (hasError) {
      // Use custom fallback if provided
      if (fallback) {
        return fallback;
      }

      // Default error UI
      return (
        <View style={styles.container}>
          <ScrollView 
            style={styles.scrollView} 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Error Icon */}
            <View style={styles.iconContainer}>
              <Ionicons name="warning" size={64} color="#FF6B6B" />
            </View>

            {/* Error Message */}
            <Text style={styles.title}>Oops! Something went wrong</Text>
            <Text style={styles.subtitle}>
              We encountered an unexpected error. Don't worry, your data is safe.
            </Text>

            {/* Error Details (in development) */}
            {__DEV__ && error && (
              <View style={styles.errorDetails}>
                <Text style={styles.errorTitle}>Error Details (Development Only)</Text>
                <Text style={styles.errorMessage}>{error.message}</Text>
                {error.stack && (
                  <ScrollView style={styles.stackTrace} horizontal>
                    <Text style={styles.stackText}>{error.stack}</Text>
                  </ScrollView>
                )}
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.actionsContainer}>
              <TouchableOpacity style={styles.primaryButton} onPress={this.handleRetry}>
                <Ionicons name="refresh" size={20} color="#fff" />
                <Text style={styles.primaryButtonText}>Try Again</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondaryButton} onPress={this.handleReload}>
                <Ionicons name="reload" size={20} color="#007ACC" />
                <Text style={styles.secondaryButtonText}>Reload App</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.ghostButton} onPress={this.handleReportError}>
                <Ionicons name="bug" size={20} color="#6C757D" />
                <Text style={styles.ghostButtonText}>Report Issue</Text>
              </TouchableOpacity>
            </View>

            {/* Help Text */}
            <View style={styles.helpContainer}>
              <Text style={styles.helpText}>
                If this problem persists, please contact our support team.
              </Text>
            </View>
          </ScrollView>
        </View>
      );
    }

    return children;
  }
}

/**
 * Component styles
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  errorDetails: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
    width: '100%',
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC3545',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: '#212529',
    marginBottom: 12,
    fontFamily: 'monospace',
  },
  stackTrace: {
    maxHeight: 150,
    backgroundColor: '#F8F9FA',
    borderRadius: 4,
    padding: 8,
  },
  stackText: {
    fontSize: 12,
    color: '#495057',
    fontFamily: 'monospace',
  },
  actionsContainer: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007ACC',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007ACC',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  secondaryButtonText: {
    color: '#007ACC',
    fontSize: 16,
    fontWeight: '600',
  },
  ghostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  ghostButtonText: {
    color: '#6C757D',
    fontSize: 16,
    fontWeight: '500',
  },
  helpContainer: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#DEE2E6',
  },
  helpText: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default ErrorBoundary;