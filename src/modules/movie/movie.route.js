const express = require('express');
const router = express.Router();
const { 
  createMovie, 
  updateMovie, 
  deleteMovie, 
  getAllMovies 
} = require('./movie.controller');

const verifyToken = require('../../middleware/verifyToken');

// Public routes
router.get('/', getAllMovies);

// Protected Admin routes
router.post('/', verifyToken, createMovie);
router.put('/:id', verifyToken, updateMovie);
router.delete('/:id', verifyToken, deleteMovie);

module.exports = router;