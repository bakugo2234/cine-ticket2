const catchAsync = require('../../utils/catchAsync');
const authService = require('./auth.service');

const register = catchAsync(async (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    const error = new Error('Please provide name, email and password');
    error.statusCode = 400;
    throw error;
  }

  const result = await authService.register({ name, email, password });

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: result
  });
});

const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const error = new Error('Please provide email and password');
    error.statusCode = 400;
    throw error;
  }

  const result = await authService.login({ email, password });

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: result
  });
});

module.exports = {
  register,
  login
};