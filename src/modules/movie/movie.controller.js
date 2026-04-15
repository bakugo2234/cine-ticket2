const catchAsync = require('../../utils/catchAsync');
const movieService = require('./movie.service');

const createMovie = catchAsync(async (req, res, next) => {
  const movie = await movieService.createMovie(req.body);

  res.status(201).json({
    success: true,
    message: 'Movie created successfully',
    data: movie
  });
});

const updateMovie = catchAsync(async (req, res, next) => {
  const movie = await movieService.updateMovie(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Movie updated successfully',
    data: movie
  });
});

const deleteMovie = catchAsync(async (req, res, next) => {
  await movieService.deleteMovie(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Movie deleted successfully'
  });
});

const getAllMovies = catchAsync(async (req, res, next) => {
  const result = await movieService.getAllMovies(req.query);

  res.status(200).json({
    success: true,
    ...result
  });
});

module.exports = {
  createMovie,
  updateMovie,
  deleteMovie,
  getAllMovies
};