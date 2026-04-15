const express = require('express');
const router = express.Router();
const { createShowtime, getShowtimes } = require('./showtime.controller');
const verifyToken = require('../../middleware/verifyToken');

router.get('/', getShowtimes);                    // Public - Get showtimes with filters
router.post('/', verifyToken, createShowtime);    // Admin only

module.exports = router;