/**
 * Influencer Controller Tests
 * Tests for influencer CRUD operations
 */

const request = require('supertest');
const app = require('../index');

describe('Influencer Controller', () => {
  describe('GET /api/influencers', () => {
    it('should get all influencers', async () => {
      const res = await request(app)
        .get('/api/influencers')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data).toBeInstanceOf(Array);
      expect(res.body.pagination.total).toBeGreaterThan(0);
    });
  });

  describe('GET /api/influencers/:id', () => {
    it('should get a single influencer by ID', async () => {
      const res = await request(app)
        .get('/api/influencers/1')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('id', '1');
      expect(res.body.data).toHaveProperty('name');
      expect(res.body.data).toHaveProperty('username');
    });

    it('should return 404 for non-existent influencer', async () => {
      const res = await request(app)
        .get('/api/influencers/999')
        .expect(404);

      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toContain('not found');
    });

    it('should return 404 for invalid route', async () => {
      await request(app)
        .get('/api/influencers/invalid-id-format')
        .expect(404);
    });
  });

  describe('POST /api/influencers', () => {
    const validInfluencerData = {
      name: 'Test Influencer',
      username: 'testinfluencer',
      email: 'test@example.com',
      bio: 'A test influencer for unit testing',
      category: 'tech',
      aiPersonality: {
        tone: 'professional',
        topics: ['testing', 'automation'],
        postingFrequency: 'daily'
      },
      socialAccounts: [
        {
          platform: 'instagram',
          handle: '@testinfluencer',
          connected: true
        }
      ]
    };

    it('should create a new influencer with valid data', async () => {
      const res = await request(app)
        .post('/api/influencers')
        .send(validInfluencerData)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.name).toBe(validInfluencerData.name);
      expect(res.body.data.username).toBe(validInfluencerData.username);
    });

    it('should return 400 for missing required fields', async () => {
      const invalidData = { ...validInfluencerData };
      delete invalidData.name;

      const res = await request(app)
        .post('/api/influencers')
        .send(invalidData)
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toContain('required');
    });

    it('should return 400 for invalid email format', async () => {
      const invalidData = { ...validInfluencerData, email: 'invalid-email' };

      const res = await request(app)
        .post('/api/influencers')
        .send(invalidData)
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toContain('email');
    });

    it('should return 400 for duplicate username', async () => {
      const duplicateData = { ...validInfluencerData, username: 'aisarahtech' };

      const res = await request(app)
        .post('/api/influencers')
        .send(duplicateData)
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toContain('Username already exists');
    });
  });

  describe('PUT /api/influencers/:id', () => {
    const updateData = {
      name: 'Updated Name',
      bio: 'Updated bio'
    };

    it('should update an existing influencer', async () => {
      const res = await request(app)
        .put('/api/influencers/1')
        .send(updateData)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe(updateData.name);
      expect(res.body.data.bio).toBe(updateData.bio);
    });

    it('should return 404 for non-existent influencer', async () => {
      const res = await request(app)
        .put('/api/influencers/999')
        .send(updateData)
        .expect(404);

      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toContain('not found');
    });

    it('should return 400 for invalid update data', async () => {
      const invalidData = { email: 'invalid-email' };

      const res = await request(app)
        .put('/api/influencers/1')
        .send(invalidData)
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toContain('email');
    });
  });

  describe('DELETE /api/influencers/:id', () => {
    it('should delete an existing influencer', async () => {
      const res = await request(app)
        .delete('/api/influencers/2')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.message).toContain('deleted successfully');
    });

    it('should return 404 for non-existent influencer', async () => {
      const res = await request(app)
        .delete('/api/influencers/999')
        .expect(404);

      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toContain('not found');
    });
  });
});

describe('API Health Check', () => {
  it('should return health status', async () => {
    const res = await request(app)
      .get('/api/health')
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('API is healthy');
    expect(res.body).toHaveProperty('timestamp');
    expect(res.body).toHaveProperty('uptime');
  });
});

describe('API Root', () => {
  it('should return API information', async () => {
    const res = await request(app)
      .get('/api')
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('AI Influencer App API');
    expect(res.body).toHaveProperty('version');
    expect(res.body).toHaveProperty('endpoints');
  });
});