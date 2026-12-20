
const Task = require('../models/Task');
const mongoose = require('mongoose');

// Get all tasks belonging to logged-in user
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user })
            .sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch tasks.'
        });
    }
};

// Create a new task
const createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required.'
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description: description || '',
            dueDate: dueDate || null,
            user: req.user
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to create task.'
        });
    }
};

// Update a task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID.'
            });
        }

        const { title, description, dueDate, isCompleted } = req.body;

        const updates = {};

        if (title !== undefined) {
            if (!title.trim()) {
                return res.status(400).json({
                    message: 'Task title cannot be empty.'
                });
            }
            updates.title = title.trim();
        }

        if (description !== undefined) updates.description = description;
        if (dueDate !== undefined) updates.dueDate = dueDate || null;
        if (isCompleted !== undefined) updates.isCompleted = isCompleted;

        const task = await Task.findOneAndUpdate(
            { _id: id, user: req.user },
            updates,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found.'
            });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to update task.'
        });
    }
};

// Toggle task completion
const toggleTaskCompletion = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID.'
            });
        }

        const task = await Task.findOne({
            _id: id,
            user: req.user
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found.'
            });
        }

        task.isCompleted = !task.isCompleted;
        await task.save();

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to update task status.'
        });
    }
};

// Delete a task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID.'
            });
        }

        const task = await Task.findOneAndDelete({
            _id: id,
            user: req.user
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully.'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete task.'
        });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    toggleTaskCompletion,
    deleteTask
};
