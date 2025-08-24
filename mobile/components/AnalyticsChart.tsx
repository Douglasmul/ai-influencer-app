/**
 * Analytics Chart Component
 * Interactive chart component for displaying performance metrics and trends
 * Features line charts, bar charts, and customizable styling
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useTheme } from '../context';
import { ChartDataPoint } from '../types';
import { formatLargeNumber } from '../utils';

const { width: screenWidth } = Dimensions.get('window');

interface AnalyticsChartProps {
  data: ChartDataPoint[];
  height?: number;
  color?: string;
  type?: 'line' | 'bar';
  showGrid?: boolean;
  showLabels?: boolean;
  animated?: boolean;
}

/**
 * Analytics Chart Component
 * Renders performance data in visual chart format
 * Currently implements a simple custom chart - can be replaced with react-native-chart-kit or similar
 * 
 * @param data - Array of chart data points
 * @param height - Chart height in pixels
 * @param color - Primary chart color
 * @param type - Chart type (line or bar)
 * @param showGrid - Whether to show grid lines
 * @param showLabels - Whether to show data labels
 * @param animated - Whether to animate chart (TODO: implement)
 * @returns Analytics chart component
 */
const AnalyticsChart: React.FC<AnalyticsChartProps> = ({
  data,
  height = 200,
  color,
  type = 'line',
  showGrid = true,
  showLabels = true,
}) => {
  const { theme } = useTheme();
  const chartColor = color || theme.colors.primary;

  // Calculate chart dimensions
  const chartWidth = screenWidth - 64; // Account for padding
  const chartHeight = height - 40; // Account for labels

  /**
   * Normalize data values to fit chart height
   * @param values - Array of data values
   * @returns Normalized values between 0 and chartHeight
   */
  const normalizeValues = (values: number[]): number[] => {
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    const range = maxValue - minValue;
    
    if (range === 0) {return values.map(() => chartHeight / 2);}
    
    return values.map(value => {
      const normalized = ((value - minValue) / range) * (chartHeight - 20) + 10;
      return chartHeight - normalized; // Invert for SVG coordinate system
    });
  };

  /**
   * Generate grid lines for chart background
   * @returns Array of grid line positions
   */
  const generateGridLines = (): number[] => {
    const gridCount = 5;
    const gridSpacing = chartHeight / (gridCount - 1);
    return Array.from({ length: gridCount }, (_, i) => i * gridSpacing);
  };

  /**
   * Generate path string for line chart
   * @param points - Array of normalized points
   * @returns SVG path string
   */
  // const generateLinePath = (points: number[]): string => {
  //   if (points.length === 0) {return '';}
  //   
  //   const pointSpacing = chartWidth / (points.length - 1);
  //   let path = `M 0 ${points[0]}`;
  //   
  //   for (let i = 1; i < points.length; i++) {
  //     const x = i * pointSpacing;
  //     const y = points[i];
  //     path += ` L ${x} ${y}`;
  //   }
  //   
  //   return path;
  // };

  if (!data || data.length === 0) {
    return (
      <View style={[styles.container, { height }]}>
        <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
          No data available
        </Text>
      </View>
    );
  }

  const values = data.map(point => point.value);
  const normalizedValues = normalizeValues(values);
  const pointSpacing = chartWidth / (data.length - 1);
  const gridLines = showGrid ? generateGridLines() : [];

  return (
    <View style={[styles.container, { height }]}>
      {/* Chart Area */}
      <View style={[styles.chartArea, { width: chartWidth, height: chartHeight }]}>
        {/* Grid Lines */}
        {showGrid && (
          <View style={styles.grid}>
            {gridLines.map((y, index) => (
              <View
                key={index}
                style={[
                  styles.gridLine,
                  {
                    top: y,
                    width: chartWidth,
                    backgroundColor: theme.colors.border,
                  },
                ]}
              />
            ))}
          </View>
        )}

        {/* Chart Content */}
        {type === 'line' ? (
          // Line Chart (Simple implementation with positioned dots)
          <View style={styles.lineChart}>
            {normalizedValues.map((y, index) => {
              const x = index * pointSpacing;
              return (
                <View
                  key={index}
                  style={[
                    styles.dataPoint,
                    {
                      left: x - 4,
                      top: y - 4,
                      backgroundColor: chartColor,
                    },
                  ]}
                />
              );
            })}
            {/* Connect lines between points */}
            {normalizedValues.map((y, index) => {
              if (index === normalizedValues.length - 1) {return null;}
              
              const x1 = index * pointSpacing;
              const y1 = y;
              const x2 = (index + 1) * pointSpacing;
              const y2 = normalizedValues[index + 1];
              
              const lineLength = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
              const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
              
              return (
                <View
                  key={`line-${index}`}
                  style={[
                    styles.connectingLine,
                    {
                      left: x1,
                      top: y1,
                      width: lineLength,
                      backgroundColor: chartColor,
                      transform: [{ rotate: `${angle}deg` }],
                    },
                  ]}
                />
              );
            })}
          </View>
        ) : (
          // Bar Chart
          <View style={styles.barChart}>
            {normalizedValues.map((barHeight, index) => {
              const x = index * pointSpacing - 8; // Center bars
              const actualBarHeight = chartHeight - barHeight;
              
              return (
                <View
                  key={index}
                  style={[
                    styles.bar,
                    {
                      left: x,
                      bottom: 0,
                      height: actualBarHeight,
                      backgroundColor: chartColor,
                    },
                  ]}
                />
              );
            })}
          </View>
        )}

        {/* Data Labels */}
        {showLabels && (
          <View style={styles.dataLabels}>
            {normalizedValues.map((y, index) => {
              const x = index * pointSpacing;
              return (
                <Text
                  key={index}
                  style={[
                    styles.dataLabel,
                    {
                      left: x - 20,
                      top: y - 25,
                      color: theme.colors.text,
                    },
                  ]}
                >
                  {formatLargeNumber(values[index])}
                </Text>
              );
            })}
          </View>
        )}
      </View>

      {/* X-axis Labels */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.xAxisContainer}
      >
        <View style={[styles.xAxisLabels, { width: Math.max(chartWidth, data.length * 60) }]}>
          {data.map((point, index) => (
            <Text
              key={index}
              style={[
                styles.xAxisLabel,
                { color: theme.colors.textSecondary },
              ]}
            >
              {point.label}
            </Text>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

/**
 * Component styles
 */
const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    fontStyle: 'italic',
    marginTop: 50,
  },
  chartArea: {
    position: 'relative',
    marginHorizontal: 16,
  },
  grid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: 'absolute',
    height: 1,
    opacity: 0.3,
  },
  lineChart: {
    position: 'relative',
    flex: 1,
  },
  dataPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#fff',
    zIndex: 2,
  },
  connectingLine: {
    position: 'absolute',
    height: 2,
    zIndex: 1,
  },
  barChart: {
    position: 'relative',
    flex: 1,
  },
  bar: {
    position: 'absolute',
    width: 16,
    borderRadius: 2,
  },
  dataLabels: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  dataLabel: {
    position: 'absolute',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    width: 40,
  },
  xAxisContainer: {
    marginTop: 8,
  },
  xAxisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
  },
  xAxisLabel: {
    fontSize: 12,
    textAlign: 'center',
    flex: 1,
  },
});

export default AnalyticsChart;