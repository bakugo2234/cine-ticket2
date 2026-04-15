const catchAsync = require('../../utils/catchAsync');
const bookingService = require('./booking.service');

const createBooking = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const booking = await bookingService.createBooking(userId, req.body);

  res.status(201).json({
    success: true,
    message: 'Booking created (Pending). Complete payment to confirm.',
    data: booking
  });
});

const confirmBooking = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const { booking, tickets } = await bookingService.confirmBooking(req.params.id, userId);

  res.status(200).json({
    success: true,
    message: 'Payment successful. Tickets generated.',
    data: {
      booking,
      tickets
    }
  });
});

const getMyBookings = catchAsync(async (req, res) => {
  const bookings = await bookingService.getUserBookings(req.user.id);
  res.status(200).json({
    success: true,
    results: bookings.length,
    data: bookings
  });
});

module.exports = {
  createBooking,
  confirmBooking,
  getMyBookings
};