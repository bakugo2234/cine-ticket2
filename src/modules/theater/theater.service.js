const Theater = require('./theater.model');

const theaterService = {
  createTheater: async (theaterData) => {
    const theater = await Theater.create(theaterData);
    return theater;
  },

  getAllTheaters: async () => {
    return await Theater.find().sort({ name: 1 });
  }
};

module.exports = theaterService;