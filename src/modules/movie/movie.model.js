const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Movie title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  duration: {
    type: Number, // in minutes
    required: [true, 'Duration is required'],
    min: [1, 'Duration must be at least 1 minute']
  },
  releaseDate: {
    type: Date,
    required: [true, 'Release date is required']
  },
  posterUrl: {
    type: String,
    required: [true, 'Poster URL is required']
  },
  trailerUrl: {
    type: String,
    required: [true, 'Trailer URL is required']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for status
movieSchema.virtual('status').get(function () {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const release = new Date(this.releaseDate);
  release.setHours(0, 0, 0, 0);

  return release <= today ? 'now-showing' : 'coming-soon';
});

const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;