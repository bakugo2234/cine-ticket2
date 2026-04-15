const express = require('express');
const router = express.Router();
const { getHealth } = require('./health.controller');

// MVC + Service route
router.get('/', getHealth);

module.exports = router;