const catchAsync = require('../../utils/catchAsync');
const theaterService = require('./theater.service');

const createTheater = catchAsync(async (req, res) => {
  const theater = await theaterService.createTheater(req.body);
  res.status(201).json({
    success: true,
    message: 'Theater created successfully',
    data: theater
  });
});

const getAllTheaters = catchAsync(async (req, res) => {
  const theaters = await theaterService.getAllTheaters();
  res.status(200).json({
    success: true,
    results: theaters.length,
    data: theaters
  });
});

module.exports = {
  createTheater,
  getAllTheaters
};