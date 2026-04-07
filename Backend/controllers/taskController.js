const Task = require('../models/Task');

// @desc    Get all tasks (admin) or tasks for an employee
// @route   GET /api/tasks
const getTasks = async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === 'employee') {
      filter.assignedTo = req.user.id;
    }
    const tasks = await Task.find(filter)
      .populate('assignedTo', 'name')
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a task
// @route   POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, assignedTo } = req.body;
    if (!title || !assignedTo) {
      return res
        .status(400)
        .json({ message: 'Title and assignedTo are required' });
    }
    const task = await Task.create({ title, assignedTo });
    const populated = await task.populate('assignedTo', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a task (status, remarks)
// @route   PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Employees can only update their own tasks
    if (
      req.user.role === 'employee' &&
      task.assignedTo.toString() !== req.user.id
    ) {
      return res
        .status(403)
        .json({ message: 'Not authorized to update this task' });
    }

    const { status, remarks, title, assignedTo } = req.body;
    if (status !== undefined) task.status = status;
    if (remarks !== undefined) task.remarks = remarks;
    if (title !== undefined && req.user.role === 'admin') task.title = title;
    if (assignedTo !== undefined && req.user.role === 'admin')
      task.assignedTo = assignedTo;

    const updated = await task.save();
    const populated = await updated.populate('assignedTo', 'name');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
