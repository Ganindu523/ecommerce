// auth/auth.routes.js
const express = require('express');
const { login } = require('./auth.controller');
const router = express.Router();

// Defines the POST /api/login endpoint
router.post('/login', login);

module.exports = router;