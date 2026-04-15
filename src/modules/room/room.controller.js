const catchAsync = require('../../utils/catchAsync');
const roomService = require('./room.service');

const createRoom = catchAsync(async (req, res) => {
  const room = await roomService.createRoom(req.body);
  res.status(201).json({
    success: true,
    message: 'Room created successfully with auto-generated seat layout',
    data: room
  });
});

const getRoomsByTheater = catchAsync(async (req, res) => {
  const { theaterId } = req.params;
  const rooms = await roomService.getRoomsByTheater(theaterId);
  res.status(200).json({
    success: true,
    results: rooms.length,
    data: rooms
  });
});

module.exports = {
  createRoom,
  getRoomsByTheater
};