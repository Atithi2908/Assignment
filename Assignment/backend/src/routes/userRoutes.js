const express = require('express');
const { auth } = require('../middleware/auth');
const authController = require('../controllers/authController');

const router = express.Router();

// Protected route - get current user
router.get('/v1/me', auth, authController.getMe);

module.exports = router;
