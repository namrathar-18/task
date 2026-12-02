const express = require('express');
const path = require('path');

function createApp() {
  const app = express();
  let tasks = [];
  let nextId = 1;

  app.use(express.json());
  app.use(express.static(path.join(__dirname, 'public')));

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  app.get('/api/tasks', (req, res) => res.json(tasks));

  app.post('/api/tasks', (req, res) => {
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const task = { id: nextId++, title, done: false };
    tasks.push(task);
    res.status(201).json(task);
  });

  app.put('/api/tasks/:id', (req, res) => {
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (typeof req.body.done === 'boolean') task.done = req.body.done;
    if (typeof req.body.title === 'string' && req.body.title.trim()) {
      task.title = req.body.title.trim();
    }
    res.json(task);
  });

  app.delete('/api/tasks/:id', (req, res) => {
    const index = tasks.findIndex((t) => t.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Task not found' });
    tasks.splice(index, 1);
    res.status(204).end();
  });

  return app;
}

module.exports = createApp;
