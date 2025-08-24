/**
 * User Model
 * Schema definition and business logic for user entities
 * Demonstrates relationships with Influencer model
 * 
 * @author AI Influencer Team
 * @version 1.0.0
 * 
 * TODO: Implement actual database schema when DB is integrated
 * Current implementation uses in-memory storage for demonstration
 */

const bcrypt = require('bcryptjs');
const config = require('../config');
const { ConflictError, NotFoundError } = require('../middleware/errorHandler');

/**
 * User schema placeholder
 * When implementing with MongoDB/Mongoose, this would be:
 * 
 * const mongoose = require('mongoose');
 * 
 * const userSchema = new mongoose.Schema({
 *   username: { type: String, required: true, unique: true, trim: true },
 *   email: { type: String, required: true, unique: true, lowercase: true },
 *   password: { type: String, required: true, minlength: 6 },
 *   firstName: { type: String, required: true, trim: true },
 *   lastName: { type: String, required: true, trim: true },
 *   avatar: { type: String },
 *   role: { type: String, enum: ['user', 'admin', 'moderator'], default: 'user' },
 *   isActive: { type: Boolean, default: true },
 *   isVerified: { type: Boolean, default: false },
 *   lastLogin: { type: Date },
 *   loginAttempts: { type: Number, default: 0 },
 *   lockUntil: { type: Date },
 *   influencers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Influencer' }],
 *   preferences: {
 *     notifications: { type: Boolean, default: true },
 *     theme: { type: String, enum: ['light', 'dark'], default: 'light' },
 *     language: { type: String, default: 'en' }
 *   },
 *   createdAt: { type: Date, default: Date.now },
 *   updatedAt: { type: Date, default: Date.now }
 * }, {
 *   timestamps: true
 * });
 */

// In-memory storage for demonstration
let users = [
  {
    id: '1',
    username: 'johndoe',
    email: 'john@example.com',
    password: '$2a$10$N9qo8uLOickgx2ZMRZoMye5r.9W.Ysep.9W6.tKOGKQm6ZL6M86u6', // hashedpassword
    firstName: 'John',
    lastName: 'Doe',
    avatar: 'https://via.placeholder.com/150',
    role: 'admin',
    isActive: true,
    isVerified: true,
    lastLogin: new Date('2024-01-15T10:30:00Z'),
    loginAttempts: 0,
    lockUntil: null,
    influencers: ['1', '2'], // References to influencer IDs
    preferences: {
      notifications: true,
      theme: 'light',
      language: 'en'
    },
    createdAt: new Date('2024-01-01T00:00:00Z'),
    updatedAt: new Date('2024-01-15T10:30:00Z')
  },
  {
    id: '2',
    username: 'janesmith',
    email: 'jane@example.com',
    password: '$2a$10$N9qo8uLOickgx2ZMRZoMye5r.9W.Ysep.9W6.tKOGKQm6ZL6M86u6', // hashedpassword
    firstName: 'Jane',
    lastName: 'Smith',
    avatar: 'https://via.placeholder.com/150',
    role: 'user',
    isActive: true,
    isVerified: true,
    lastLogin: new Date('2024-01-14T15:20:00Z'),
    loginAttempts: 0,
    lockUntil: null,
    influencers: ['1'], // References to influencer IDs
    preferences: {
      notifications: false,
      theme: 'dark',
      language: 'en'
    },
    createdAt: new Date('2024-01-02T00:00:00Z'),
    updatedAt: new Date('2024-01-14T15:20:00Z')
  }
];

/**
 * Get all users with optional filtering and pagination
 * @param {Object} options - Query options
 * @returns {Array} Array of user objects (without passwords)
 */
const getAllUsers = (options = {}) => {
  const { 
    page = 1, 
    limit = config.pagination.defaultLimit,
    role,
    isActive,
    search
  } = options;

  let filteredUsers = [...users];

  // Apply filters
  if (role) {
    filteredUsers = filteredUsers.filter(user => user.role === role);
  }

  if (typeof isActive === 'boolean') {
    filteredUsers = filteredUsers.filter(user => user.isActive === isActive);
  }

  if (search) {
    const searchLower = search.toLowerCase();
    filteredUsers = filteredUsers.filter(user => 
      user.username.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower) ||
      user.firstName.toLowerCase().includes(searchLower) ||
      user.lastName.toLowerCase().includes(searchLower)
    );
  }

  // Pagination
  const offset = (page - 1) * limit;
  const paginatedUsers = filteredUsers.slice(offset, offset + limit);

  // Remove passwords from response
  return paginatedUsers.map(user => {
    const { password, ...userWithoutPassword } = user; // eslint-disable-line no-unused-vars
    return userWithoutPassword;
  });
};

/**
 * Get user by ID
 * @param {string} id - User ID
 * @param {boolean} includePassword - Whether to include password hash
 * @returns {Object|null} User object or null if not found
 */
const getUserById = (id, includePassword = false) => {
  const user = users.find(user => user.id === id);
  
  if (!user) {
    return null;
  }

  if (!includePassword) {
    const { password, ...userWithoutPassword } = user; // eslint-disable-line no-unused-vars
    return userWithoutPassword;
  }

  return user;
};

/**
 * Get user by email
 * @param {string} email - User email
 * @param {boolean} includePassword - Whether to include password hash
 * @returns {Object|null} User object or null if not found
 */
const getUserByEmail = (email, includePassword = false) => {
  const user = users.find(user => user.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    return null;
  }

  if (!includePassword) {
    const { password, ...userWithoutPassword } = user; // eslint-disable-line no-unused-vars
    return userWithoutPassword;
  }

  return user;
};

/**
 * Get user by username
 * @param {string} username - Username
 * @param {boolean} includePassword - Whether to include password hash
 * @returns {Object|null} User object or null if not found
 */
const getUserByUsername = (username, includePassword = false) => {
  const user = users.find(user => user.username.toLowerCase() === username.toLowerCase());
  
  if (!user) {
    return null;
  }

  if (!includePassword) {
    const { password, ...userWithoutPassword } = user; // eslint-disable-line no-unused-vars
    return userWithoutPassword;
  }

  return user;
};

/**
 * Create new user
 * @param {Object} userData - User data
 * @returns {Object} Created user object (without password)
 */
const createUser = async (userData) => {
  // Validate unique constraints
  const existingEmail = getUserByEmail(userData.email);
  if (existingEmail) {
    throw new ConflictError('Email already exists');
  }

  const existingUsername = getUserByUsername(userData.username);
  if (existingUsername) {
    throw new ConflictError('Username already exists');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(userData.password, config.security.saltRounds);

  const newUser = {
    id: Date.now().toString(),
    username: userData.username.toLowerCase(),
    email: userData.email.toLowerCase(),
    password: hashedPassword,
    firstName: userData.firstName,
    lastName: userData.lastName,
    avatar: userData.avatar || null,
    role: userData.role || 'user',
    isActive: true,
    isVerified: false,
    lastLogin: null,
    loginAttempts: 0,
    lockUntil: null,
    influencers: [],
    preferences: {
      notifications: true,
      theme: 'light',
      language: 'en',
      ...userData.preferences
    },
    createdAt: new Date(),
    updatedAt: new Date()
  };

  users.push(newUser);

  // Return user without password
  const { password, ...userWithoutPassword } = newUser; // eslint-disable-line no-unused-vars
  return userWithoutPassword;
};

/**
 * Update user by ID
 * @param {string} id - User ID
 * @param {Object} updateData - Data to update
 * @returns {Object|null} Updated user object or null if not found
 */
const updateUser = async (id, updateData) => {
  const userIndex = users.findIndex(user => user.id === id);
  
  if (userIndex === -1) {
    return null;
  }

  const user = users[userIndex];

  // Check unique constraints if updating email or username
  if (updateData.email && updateData.email !== user.email) {
    const existingEmail = getUserByEmail(updateData.email);
    if (existingEmail && existingEmail.id !== id) {
      throw new ConflictError('Email already exists');
    }
  }

  if (updateData.username && updateData.username !== user.username) {
    const existingUsername = getUserByUsername(updateData.username);
    if (existingUsername && existingUsername.id !== id) {
      throw new ConflictError('Username already exists');
    }
  }

  // Hash new password if provided
  if (updateData.password) {
    updateData.password = await bcrypt.hash(updateData.password, config.security.saltRounds);
  }

  // Update user
  users[userIndex] = {
    ...user,
    ...updateData,
    updatedAt: new Date()
  };

  // Return updated user without password
  const { password, ...userWithoutPassword } = users[userIndex]; // eslint-disable-line no-unused-vars
  return userWithoutPassword;
};

/**
 * Delete user by ID
 * @param {string} id - User ID
 * @returns {boolean} True if deleted, false if not found
 */
const deleteUser = (id) => {
  const userIndex = users.findIndex(user => user.id === id);
  
  if (userIndex === -1) {
    return false;
  }

  users.splice(userIndex, 1);
  return true;
};

/**
 * Verify user password
 * @param {string} email - User email
 * @param {string} password - Plain text password
 * @returns {Object|null} User object if valid, null if invalid
 */
const verifyPassword = async (email, password) => {
  const user = getUserByEmail(email, true);
  
  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.password);
  
  if (!isValid) {
    return null;
  }

  // Return user without password
  const { password: userPassword, ...userWithoutPassword } = user; // eslint-disable-line no-unused-vars
  return userWithoutPassword;
};

/**
 * Handle failed login attempt
 * @param {string} email - User email
 */
const handleFailedLogin = async (email) => {
  const user = getUserByEmail(email, true);
  
  if (!user) {
    return;
  }

  const userIndex = users.findIndex(u => u.id === user.id);
  
  users[userIndex].loginAttempts += 1;
  
  // Lock account if too many attempts
  if (users[userIndex].loginAttempts >= config.security.maxLoginAttempts) {
    users[userIndex].lockUntil = new Date(Date.now() + config.security.lockoutTime);
  }
  
  users[userIndex].updatedAt = new Date();
};

/**
 * Handle successful login
 * @param {string} email - User email
 */
const handleSuccessfulLogin = async (email) => {
  const user = getUserByEmail(email, true);
  
  if (!user) {
    return;
  }

  const userIndex = users.findIndex(u => u.id === user.id);
  
  users[userIndex].loginAttempts = 0;
  users[userIndex].lockUntil = null;
  users[userIndex].lastLogin = new Date();
  users[userIndex].updatedAt = new Date();
};

/**
 * Check if user account is locked
 * @param {string} email - User email
 * @returns {boolean} True if locked, false otherwise
 */
const isAccountLocked = (email) => {
  const user = getUserByEmail(email, true);
  
  if (!user || !user.lockUntil) {
    return false;
  }

  return user.lockUntil > new Date();
};

/**
 * Add influencer to user's collection
 * @param {string} userId - User ID
 * @param {string} influencerId - Influencer ID
 */
const addInfluencerToUser = (userId, influencerId) => {
  const userIndex = users.findIndex(user => user.id === userId);
  
  if (userIndex === -1) {
    throw new NotFoundError('User');
  }

  if (!users[userIndex].influencers.includes(influencerId)) {
    users[userIndex].influencers.push(influencerId);
    users[userIndex].updatedAt = new Date();
  }
};

/**
 * Remove influencer from user's collection
 * @param {string} userId - User ID
 * @param {string} influencerId - Influencer ID
 */
const removeInfluencerFromUser = (userId, influencerId) => {
  const userIndex = users.findIndex(user => user.id === userId);
  
  if (userIndex === -1) {
    throw new NotFoundError('User');
  }

  users[userIndex].influencers = users[userIndex].influencers.filter(id => id !== influencerId);
  users[userIndex].updatedAt = new Date();
};

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  getUserByUsername,
  createUser,
  updateUser,
  deleteUser,
  verifyPassword,
  handleFailedLogin,
  handleSuccessfulLogin,
  isAccountLocked,
  addInfluencerToUser,
  removeInfluencerFromUser
};