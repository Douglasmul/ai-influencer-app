/**
 * Analytics Controller
 * Handles analytics data, metrics, and reporting functionality
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 */

const Joi = require('joi');
const config = require('../../config');
const logger = require('../../utils/logger');
const { processQuery } = require('../../utils/pagination');
const { User, Influencer } = require('../../models');
const { 
  asyncHandler, 
  ValidationError,
  NotFoundError 
} = require('../../middleware/errorHandler');

/**
 * Validation schemas for analytics
 */
const dateRangeSchema = Joi.object({
  startDate: Joi.date().iso().required(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')).required(),
  granularity: Joi.string().valid('day', 'week', 'month').default('day')
});

const metricsQuerySchema = Joi.object({
  period: Joi.string().valid('7d', '30d', '90d', '1y').default('30d'),
  metric: Joi.string().valid('users', 'influencers', 'engagement', 'posts').default('users')
});

/**
 * Generate mock analytics data for demonstration
 * In a real application, this would query actual database metrics
 */
class AnalyticsService {
  /**
   * Generate user growth metrics
   * @param {string} period - Time period
   * @returns {Object} User growth data
   */
  static generateUserGrowth(period = '30d') {
    const periods = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
      '1y': 365
    };

    const days = periods[period] || 30;
    const data = [];
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toISOString().split('T')[0],
        newUsers: Math.floor(Math.random() * 50) + 10,
        totalUsers: 100 + (days - i) * 5 + Math.floor(Math.random() * 20),
        activeUsers: Math.floor(Math.random() * 80) + 20
      });
    }

    return data;
  }

  /**
   * Generate influencer performance metrics
   * @param {string} period - Time period
   * @returns {Object} Influencer metrics
   */
  static generateInfluencerMetrics(period = '30d') {
    const influencers = Influencer.getAllInfluencers();
    
    return influencers.map(influencer => ({
      id: influencer.id,
      name: influencer.name,
      username: influencer.username,
      category: influencer.category,
      followers: influencer.followers,
      engagement: {
        rate: Math.random() * 10 + 2, // 2-12%
        likes: Math.floor(Math.random() * 1000) + 100,
        comments: Math.floor(Math.random() * 200) + 20,
        shares: Math.floor(Math.random() * 100) + 10
      },
      posts: {
        total: Math.floor(Math.random() * 50) + 10,
        thisWeek: Math.floor(Math.random() * 7) + 1
      },
      growth: {
        followers: Math.random() * 20 - 10, // -10% to +10%
        engagement: Math.random() * 30 - 15 // -15% to +15%
      }
    }));
  }

  /**
   * Generate platform-wide statistics
   * @returns {Object} Platform statistics
   */
  static generatePlatformStats() {
    const users = User.getAllUsers();
    const influencers = Influencer.getAllInfluencers();

    return {
      users: {
        total: users.length,
        active: users.filter(u => u.isActive).length,
        verified: users.filter(u => u.isVerified).length,
        new_this_month: Math.floor(users.length * 0.1)
      },
      influencers: {
        total: influencers.length,
        active: influencers.filter(i => i.metrics.totalPosts > 0).length,
        categories: this.getCategoryDistribution(influencers),
        average_followers: Math.floor(
          influencers.reduce((sum, i) => sum + i.followers, 0) / influencers.length
        )
      },
      content: {
        total_posts: influencers.reduce((sum, i) => sum + i.metrics.totalPosts, 0),
        avg_engagement: this.calculateAverageEngagement(influencers),
        posts_this_week: Math.floor(Math.random() * 100) + 50
      },
      performance: {
        response_time: Math.random() * 200 + 50, // 50-250ms
        uptime: 99.9,
        requests_per_day: Math.floor(Math.random() * 10000) + 5000
      }
    };
  }

  /**
   * Get category distribution for influencers
   * @param {Array} influencers - Array of influencers
   * @returns {Object} Category distribution
   */
  static getCategoryDistribution(influencers) {
    const distribution = {};
    
    influencers.forEach(influencer => {
      const category = influencer.category;
      distribution[category] = (distribution[category] || 0) + 1;
    });

    return distribution;
  }

  /**
   * Calculate average engagement across influencers
   * @param {Array} influencers - Array of influencers
   * @returns {number} Average engagement rate
   */
  static calculateAverageEngagement(influencers) {
    if (influencers.length === 0) return 0;
    
    const total = influencers.reduce((sum, i) => sum + i.metrics.avgEngagement, 0);
    return Math.round((total / influencers.length) * 100) / 100;
  }

  /**
   * Generate trend data for specific metric
   * @param {string} metric - Metric name
   * @param {number} days - Number of days
   * @returns {Array} Trend data
   */
  static generateTrendData(metric, days = 30) {
    const data = [];
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      let value;
      switch (metric) {
        case 'users':
          value = Math.floor(Math.random() * 50) + 10;
          break;
        case 'influencers':
          value = Math.floor(Math.random() * 5) + 1;
          break;
        case 'engagement':
          value = Math.random() * 10 + 2;
          break;
        case 'posts':
          value = Math.floor(Math.random() * 100) + 20;
          break;
        default:
          value = Math.floor(Math.random() * 100);
      }
      
      data.push({
        date: date.toISOString().split('T')[0],
        value
      });
    }

    return data;
  }
}

/**
 * Get dashboard overview
 * @route GET /api/analytics/dashboard
 * @access Private (Admin/Moderator)
 */
const getDashboard = asyncHandler(async (req, res) => {
  const startTime = Date.now();

  // Generate dashboard data
  const stats = AnalyticsService.generatePlatformStats();
  const userGrowth = AnalyticsService.generateUserGrowth('30d');
  const topInfluencers = AnalyticsService.generateInfluencerMetrics('30d')
    .sort((a, b) => b.followers - a.followers)
    .slice(0, 5);

  // Log performance
  logger.logPerformance('dashboard_load', Date.now() - startTime, {
    userId: req.user.id
  });

  res.json({
    success: true,
    data: {
      stats,
      charts: {
        userGrowth: userGrowth.slice(-7), // Last 7 days for overview
        topInfluencers: topInfluencers.map(inf => ({
          name: inf.name,
          followers: inf.followers,
          engagement: inf.engagement.rate
        }))
      },
      lastUpdated: new Date().toISOString()
    }
  });
});

/**
 * Get user analytics
 * @route GET /api/analytics/users
 * @access Private (Admin/Moderator)
 */
const getUserAnalytics = asyncHandler(async (req, res, next) => {
  const { period = '30d' } = req.query;

  // Validate period
  const validPeriods = ['7d', '30d', '90d', '1y'];
  if (!validPeriods.includes(period)) {
    return next(new ValidationError('Invalid period. Must be one of: 7d, 30d, 90d, 1y'));
  }

  const userGrowth = AnalyticsService.generateUserGrowth(period);
  const users = User.getAllUsers();

  // Calculate additional metrics
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  const verifiedUsers = users.filter(u => u.isVerified).length;
  
  // Role distribution
  const roleDistribution = users.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {});

  res.json({
    success: true,
    data: {
      summary: {
        total: totalUsers,
        active: activeUsers,
        verified: verifiedUsers,
        activeRate: totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0,
        verificationRate: totalUsers > 0 ? Math.round((verifiedUsers / totalUsers) * 100) : 0
      },
      distribution: {
        roles: roleDistribution
      },
      growth: userGrowth,
      period
    }
  });
});

/**
 * Get influencer analytics
 * @route GET /api/analytics/influencers
 * @access Private (Admin/Moderator)
 */
const getInfluencerAnalytics = asyncHandler(async (req, res, next) => {
  const { period = '30d', category } = req.query;

  // Validate period
  const validPeriods = ['7d', '30d', '90d', '1y'];
  if (!validPeriods.includes(period)) {
    return next(new ValidationError('Invalid period. Must be one of: 7d, 30d, 90d, 1y'));
  }

  let influencerMetrics = AnalyticsService.generateInfluencerMetrics(period);

  // Filter by category if specified
  if (category) {
    influencerMetrics = influencerMetrics.filter(inf => inf.category === category);
  }

  // Calculate summary statistics
  const totalInfluencers = influencerMetrics.length;
  const totalFollowers = influencerMetrics.reduce((sum, inf) => sum + inf.followers, 0);
  const avgEngagement = totalInfluencers > 0 
    ? influencerMetrics.reduce((sum, inf) => sum + inf.engagement.rate, 0) / totalInfluencers 
    : 0;

  // Category distribution
  const categoryDistribution = AnalyticsService.getCategoryDistribution(
    influencerMetrics.map(m => ({ category: m.category }))
  );

  // Top performers
  const topByFollowers = influencerMetrics
    .sort((a, b) => b.followers - a.followers)
    .slice(0, 10);

  const topByEngagement = influencerMetrics
    .sort((a, b) => b.engagement.rate - a.engagement.rate)
    .slice(0, 10);

  res.json({
    success: true,
    data: {
      summary: {
        total: totalInfluencers,
        totalFollowers,
        averageFollowers: totalInfluencers > 0 ? Math.floor(totalFollowers / totalInfluencers) : 0,
        averageEngagement: Math.round(avgEngagement * 100) / 100
      },
      distribution: {
        categories: categoryDistribution
      },
      topPerformers: {
        byFollowers: topByFollowers.slice(0, 5),
        byEngagement: topByEngagement.slice(0, 5)
      },
      metrics: influencerMetrics,
      period,
      filters: category ? { category } : {}
    }
  });
});

/**
 * Get specific influencer analytics
 * @route GET /api/analytics/influencers/:id
 * @access Private (Admin/Moderator or Owner)
 */
const getInfluencerAnalyticsById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { period = '30d' } = req.query;

  const influencer = Influencer.getInfluencerById(id);
  if (!influencer) {
    return next(new NotFoundError('Influencer'));
  }

  // Check ownership if not admin/moderator
  if (req.user.role !== 'admin' && req.user.role !== 'moderator') {
    const user = User.getUserById(req.user.id);
    if (!user.influencers.includes(id)) {
      return next(new AuthorizationError('You can only view analytics for your own influencers'));
    }
  }

  // Generate detailed analytics for specific influencer
  const metrics = AnalyticsService.generateInfluencerMetrics(period)
    .find(m => m.id === id) || {};

  const trendData = {
    followers: AnalyticsService.generateTrendData('users', 30),
    engagement: AnalyticsService.generateTrendData('engagement', 30),
    posts: AnalyticsService.generateTrendData('posts', 30)
  };

  res.json({
    success: true,
    data: {
      influencer: {
        id: influencer.id,
        name: influencer.name,
        username: influencer.username,
        category: influencer.category,
        followers: influencer.followers
      },
      metrics,
      trends: trendData,
      period
    }
  });
});

/**
 * Get system performance metrics
 * @route GET /api/analytics/performance
 * @access Private (Admin)
 */
const getPerformanceMetrics = asyncHandler(async (req, res) => {
  const { period = '24h' } = req.query;

  // Generate mock performance data
  const performanceData = {
    system: {
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      cpu: Math.random() * 100, // Mock CPU usage
      diskSpace: {
        total: 100 * 1024 * 1024 * 1024, // 100GB
        used: Math.random() * 50 * 1024 * 1024 * 1024, // Random usage
        available: 50 * 1024 * 1024 * 1024
      }
    },
    api: {
      totalRequests: Math.floor(Math.random() * 10000) + 5000,
      averageResponseTime: Math.random() * 200 + 50,
      errorRate: Math.random() * 5, // 0-5%
      requestsPerSecond: Math.random() * 100 + 50
    },
    database: {
      connections: Math.floor(Math.random() * 20) + 5,
      queryTime: Math.random() * 100 + 10,
      cachehitRate: Math.random() * 20 + 80 // 80-100%
    },
    period
  };

  res.json({
    success: true,
    data: performanceData
  });
});

/**
 * Export analytics data
 * @route GET /api/analytics/export
 * @access Private (Admin/Moderator)
 */
const exportAnalytics = asyncHandler(async (req, res, next) => {
  const { type = 'json', startDate, endDate } = req.query;

  // Validate date range if provided
  if (startDate || endDate) {
    const { error } = dateRangeSchema.validate({
      startDate: startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: endDate || new Date().toISOString()
    });
    
    if (error) {
      return next(new ValidationError(error.details[0].message));
    }
  }

  const exportData = {
    generated: new Date().toISOString(),
    period: {
      start: startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      end: endDate || new Date().toISOString()
    },
    platform: AnalyticsService.generatePlatformStats(),
    users: AnalyticsService.generateUserGrowth('30d'),
    influencers: AnalyticsService.generateInfluencerMetrics('30d')
  };

  // Set appropriate headers based on type
  if (type === 'csv') {
    // In a real app, you'd convert to CSV format
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=analytics.csv');
    // For demo, return JSON with CSV note
    res.json({
      success: true,
      message: 'CSV export would be implemented here',
      data: exportData
    });
  } else {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=analytics.json');
    res.json({
      success: true,
      data: exportData
    });
  }

  logger.info('Analytics exported', {
    type,
    userId: req.user.id,
    period: exportData.period
  });
});

module.exports = {
  getDashboard,
  getUserAnalytics,
  getInfluencerAnalytics,
  getInfluencerAnalyticsById,
  getPerformanceMetrics,
  exportAnalytics
};