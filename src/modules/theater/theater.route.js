const express = require('express');
const router = express.Router();
const { createTheater, getAllTheaters } = require('./theater.controller');
const verifyToken = require('../../middleware/verifyToken');

router.get('/', getAllTheaters);
router.post('/', verifyToken, createTheater);   // Admin only

module.exports = router;