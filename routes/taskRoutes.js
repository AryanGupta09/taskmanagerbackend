const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { taskValidation, validate } = require('../middleware/validator');

// Create task and get all tasks routes
router
  .route('/')
  .post(protect, taskValidation, validate, createTask)
  .get(protect, getTasks);

// Get, update, and delete single task routes
router
  .route('/:id')
  .get(protect, getTaskById)
  .put(protect, updateTask)
  .delete(protect, deleteTask);

module.exports = router;
