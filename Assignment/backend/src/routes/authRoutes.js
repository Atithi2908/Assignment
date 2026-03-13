const express = require('express');
const authController = require('../controllers/authController');
const handleValidationErrors = require('../middleware/validation');
const { registerValidation, loginValidation } = require('../validation/authValidation');

const router = express.Router();

router.post('/register', registerValidation, handleValidationErrors, authController.register);
router.post('/login', loginValidation, handleValidationErrors, authController.login);

module.exports = router;
