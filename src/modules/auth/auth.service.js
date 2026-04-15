const jwt = require('jsonwebtoken');
const User = require('./auth.model');

const authService = {
  /**
   * Register new user
   */
  register: async (userData) => {
    const { name, email, password } = userData;

    // Explicit check (MongoDB unique index will also enforce)
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error('User with this email already exists');
      error.statusCode = 400;
      throw error;
    }

    const user = new User({ name, email, password });
    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '30d' }
    );

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email
    };

    return { user: userResponse, token };
  },

  /**
   * Login user
   */
  login: async (credentials) => {
    const { email, password } = credentials;

    // Explicitly select password (because schema has select: false)
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '30d' }
    );

    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email
    };

    return { user: userResponse, token };
  }
};

module.exports = authService;