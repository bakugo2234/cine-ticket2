const express = require('express');
const router = express.Router();
const { 
  createBooking, 
  confirmBooking, 
  getMyBookings 
} = require('./booking.controller');

const verifyToken = require('../../middleware/verifyToken');

// Protected routes
router.post('/', verifyToken, createBooking);
router.post('/:id/confirm', verifyToken, confirmBooking);
router.get('/my-bookings', verifyToken, getMyBookings);

module.exports = router;