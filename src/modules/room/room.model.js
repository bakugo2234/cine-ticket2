const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  theaterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Theater',
    required: [true, 'Theater is required']
  },
  name: {
    type: String,
    required: [true, 'Room name is required'],
    trim: true
  },
  seatLayout: {
    type: [[String]],        // 2D array: null = aisle, string = seat label (A1, A2, ...)
    required: [true, 'Seat layout is required']
  },
  totalSeats: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

// Pre-save: calculate total seats
roomSchema.pre('save', function (next) {
  if (this.seatLayout) {
    this.totalSeats = this.seatLayout
      .flat()
      .filter(seat => seat !== null && seat !== undefined).length;
  }
  next();
});

const Room = mongoose.model('Room', roomSchema);
module.exports = Room;