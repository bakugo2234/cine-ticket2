const Showtime = require('./showtime.model');
const Room = require('../room/room.model');
const Movie = require('../movie/movie.model');

const showtimeService = {
  /**
   * Check for overlapping showtimes in the same room
   */
  isOverlapping: async (roomId, startTime, endTime, excludeShowtimeId = null) => {
    const query = {
      roomId,
      $or: [
        { startTime: { $lt: endTime }, endTime: { $gt: startTime } }, // Overlap condition
      ]
    };

    if (excludeShowtimeId) {
      query._id = { $ne: excludeShowtimeId };
    }

    const overlapping = await Showtime.findOne(query);
    return !!overlapping;
  },

  createShowtime: async (showtimeData) => {
    const { movieId, roomId, startTime, endTime, price } = showtimeData;

    // 1. Validate that movie and room exist
    const [movie, room] = await Promise.all([
      Movie.findById(movieId),
      Room.findById(roomId)
    ]);

    if (!movie) {
      const error = new Error('Movie not found');
      error.statusCode = 404;
      throw error;
    }

    if (!room) {
      const error = new Error('Room not found');
      error.statusCode = 404;
      throw error;
    }

    // 2. Prevent overlapping showtimes in the same room
    const hasOverlap = await showtimeService.isOverlapping(roomId, startTime, endTime);
    if (hasOverlap) {
      const error = new Error('Showtime overlaps with an existing showtime in this room');
      error.statusCode = 409; // Conflict
      throw error;
    }

    // 3. Ensure endTime > startTime
    if (new Date(endTime) <= new Date(startTime)) {
      const error = new Error('End time must be after start time');
      error.statusCode = 400;
      throw error;
    }

    const showtime = await Showtime.create({
      movieId,
      roomId,
      startTime,
      endTime,
      price
    });

    return showtime;
  },

  getShowtimes: async (query = {}) => {
    const { movieId, roomId, date } = query;

    const filter = {};

    if (movieId) filter.movieId = movieId;
    if (roomId) filter.roomId = roomId;

    // Filter by date (optional)
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      filter.startTime = { $gte: startOfDay, $lte: endOfDay };
    }

    return await Showtime.find(filter)
      .populate('movieId', 'title duration posterUrl')
      .populate('roomId', 'name theaterId')
      .sort({ startTime: 1 });
  }
};

module.exports = showtimeService;