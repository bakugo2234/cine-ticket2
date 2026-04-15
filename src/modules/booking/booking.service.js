const Booking = require('./booking.model');
const Ticket = require('./ticket.model');
const seatLockService = require('../../utils/seatLock');
const QRCode = require('qrcode');
const Showtime = require('../showtime/showtime.model');

const bookingService = {
  createBooking: async (userId, bookingData) => {
    const { showtimeId, seats, totalPrice } = bookingData;

    // 1. Verify all seats are still locked by this user
    for (const seat of seats) {
      const isLocked = await seatLockService.isLocked(showtimeId, seat);
      if (!isLocked) {
        const error = new Error(`Seat ${seat} is no longer locked`);
        error.statusCode = 409;
        throw error;
      }
    }

    // 2. Create pending booking
    const booking = await Booking.create({
      userId,
      showtimeId,
      seats,
      totalPrice,
      status: 'pending'
    });

    return booking;
  },

  confirmBooking: async (bookingId, userId) => {
    const booking = await Booking.findOne({ _id: bookingId, userId });

    if (!booking) {
      const error = new Error('Booking not found');
      error.statusCode = 404;
      throw error;
    }

    if (booking.status !== 'pending') {
      const error = new Error('Booking cannot be confirmed');
      error.statusCode = 400;
      throw error;
    }

    // Mock Payment (In real app → integrate Stripe/PayPal)
    const paymentSuccess = true; // Simulate success

    if (!paymentSuccess) {
      booking.status = 'failed';
      await booking.save();
      throw new Error('Payment failed');
    }

    // 3. Update booking to success
    booking.status = 'success';
    await booking.save();

    // 4. Create tickets with QR codes
    const tickets = [];

    for (const seat of booking.seats) {
      const qrData = JSON.stringify({
        ticketId: new mongoose.Types.ObjectId().toString(),
        bookingId: booking._id.toString(),
        seat: seat,
        showtimeId: booking.showtimeId.toString(),
        userId: userId
      });

      const qrCode = await QRCode.toDataURL(qrData, { 
        errorCorrectionLevel: 'H',
        margin: 2 
      });

      const ticket = await Ticket.create({
        bookingId: booking._id,
        showtimeId: booking.showtimeId,
        userId: userId,
        seatNumber: seat,
        qrCode
      });

      tickets.push(ticket);
    }

    // 5. Release all seat locks
    for (const seat of booking.seats) {
      await seatLockService.releaseSeat(booking.showtimeId, seat);
    }

    return { booking, tickets };
  },

  getUserBookings: async (userId) => {
    return await Booking.find({ userId })
      .populate('showtimeId', 'startTime endTime price')
      .populate('showtimeId.movieId', 'title')
      .sort({ createdAt: -1 });
  }
};

module.exports = bookingService;