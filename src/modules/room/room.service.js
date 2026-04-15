const Room = require('./room.model');

const roomService = {
  // Generate 2D seat layout (rows x cols)
  generateSeatLayout: (rows = 10, cols = 10, aisleAfterCol = null) => {
    const layout = [];
    const rowLabels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < cols; j++) {
        // Add aisle (null) if configured
        if (aisleAfterCol && j === aisleAfterCol) {
          row.push(null);
        }
        const seatLabel = `${rowLabels[i]}${j + 1}`;
        row.push(seatLabel);
      }
      layout.push(row);
    }
    return layout;
  },

  createRoom: async (roomData) => {
    const { theaterId, name, rows = 10, cols = 10, aisleAfterCol } = roomData;

    const seatLayout = roomService.generateSeatLayout(rows, cols, aisleAfterCol);

    const room = await Room.create({
      theaterId,
      name,
      seatLayout,
      totalSeats: 0 // will be calculated in pre-save
    });

    return room;
  },

  getRoomsByTheater: async (theaterId) => {
    return await Room.find({ theaterId }).populate('theaterId', 'name address');
  }
};

module.exports = roomService;