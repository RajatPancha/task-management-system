
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    getTasks,
    createTask,
    updateTask,
    toggleTaskCompletion,
    deleteTask
} = require('../controllers/taskController');

// All task routes require authentication
router.use(protect);

router.route('/')
    .get(getTasks)
    .post(createTask);

router.route('/:id')
    .put(updateTask)
    .delete(deleteTask);

router.patch('/:id/complete', toggleTaskCompletion);

module.exports = router;
