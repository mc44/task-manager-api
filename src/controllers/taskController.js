const Task = require('../models/Task');

async function createTask(req, res) {
  const task = await Task.create(req.body);
  res.status(201).json(task);
}

async function getTasks(req, res) {
  const tasks = await Task.find().sort({ createdAt: -1 }).lean();
  res.json(tasks);
}

async function getTaskById(req, res) {
  const task = await Task.findById(req.params.id).lean();
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
}

async function updateTask(req, res) {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).lean();
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
}

async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id).lean();
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.status(204).send();
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
