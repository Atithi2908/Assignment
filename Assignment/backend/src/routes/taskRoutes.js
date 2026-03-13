const express = require('express');
const taskController = require('../controllers/taskController');
const { auth, checkRole } = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validation');
const { createTaskValidation, updateTaskValidation } = require('../validation/taskValidation');

const router = express.Router();

// User routes
router.post('/v1/tasks', auth, createTaskValidation, handleValidationErrors, taskController.createTask);
router.get('/v1/tasks', auth, taskController.getTasks);
router.get('/v1/tasks/:id', auth, taskController.getTaskById);
router.put('/v1/tasks/:id', auth, updateTaskValidation, handleValidationErrors, taskController.updateTask);
router.delete('/v1/tasks/:id', auth, taskController.deleteTask);

// Admin routes
router.get('/v1/admin/tasks', auth, checkRole(['admin']), taskController.getAllTasks);

module.exports = router;
