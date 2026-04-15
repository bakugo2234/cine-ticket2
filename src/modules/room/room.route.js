const express = require('express');
const router = express.Router();
const { createRoom, getRoomsByTheater } = require('./room.controller');
const verifyToken = require('../../middleware/verifyToken');

router.post('/', verifyToken, createRoom);
router.get('/theater/:theaterId', getRoomsByTheater);

module.exports = router;