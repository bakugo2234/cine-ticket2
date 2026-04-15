const catchAsync = require('../../utils/catchAsync');
const healthService = require('./health.service');

const getHealth = catchAsync(async (req, res, next) => {
  const healthData = healthService.checkHealth();

  res.status(200).json({
    success: true,
    message: 'API is running smoothly',
    data: healthData
  });
});

module.exports = {
  getHealth
};