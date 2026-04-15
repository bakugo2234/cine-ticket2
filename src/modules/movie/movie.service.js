const Movie = require('./movie.model');

const movieService = {
  // Create movie (Admin)
  createMovie: async (movieData) => {
    const movie = await Movie.create(movieData);
    return movie;
  },

  // Update movie (Admin)
  updateMovie: async (id, movieData) => {
    const movie = await Movie.findByIdAndUpdate(id, movieData, {
      new: true,
      runValidators: true
    });

    if (!movie) {
      const error = new Error('Movie not found');
      error.statusCode = 404;
      throw error;
    }
    return movie;
  },

  // Delete movie (Admin)
  deleteMovie: async (id) => {
    const movie = await Movie.findByIdAndDelete(id);
    if (!movie) {
      const error = new Error('Movie not found');
      error.statusCode = 404;
      throw error;
    }
    return movie;
  },

  // Get all movies with filters, search & pagination (Public)
  getAllMovies: async (query) => {
    const { search, status, page = 1, limit = 10 } = query;

    const filter = {};

    // Search by title
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    // Status filter: now-showing or coming-soon
    if (status) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (status === 'now-showing') {
        filter.releaseDate = { $lte: today };
      } else if (status === 'coming-soon') {
        filter.releaseDate = { $gt: today };
      }
    }

    const skip = (page - 1) * limit;

    const [movies, total] = await Promise.all([
      Movie.find(filter)
        .sort({ releaseDate: -1, createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Movie.countDocuments(filter)
    ]);

    return {
      movies,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit)
      }
    };
  }
};

module.exports = movieService;