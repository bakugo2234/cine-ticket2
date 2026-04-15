const catchAsync = require('../../utils/catchAsync');
const showtimeService = require('./showtime.service');

const createShowtime = catchAsync(async (req, res, next) => {
  const showtime = await showtimeService.createShowtime(req.body);

  res.status(201).json({
    success: true,
    message: 'Showtime created successfully',
    data: showtime
  });
});

const getShowtimes = catchAsync(async (req, res, next) => {
  const showtimes = await showtimeService.getShowtimes(req.query);

  res.status(200).json({
    success: true,
    results: showtimes.length,
    data: showtimes
  });
});

module.exports = {
  createShowtime,
  getShowtimes
};