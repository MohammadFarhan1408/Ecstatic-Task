const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let taskStore = [];
let nextTaskId = 1;

const parseTaskId = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id) || id <= 0) {
    res.status(400).json({ message: "Invalid task id" });
    return null;
  }
  return id;
};

const findTaskById = (id) => taskStore.find((task) => task.id === id);

const findTaskIndexById = (id) =>
  taskStore.findIndex((task) => task.id === id);

app.get("/api/tasks", (req, res) => {
  res.json(taskStore);
});

app.get("/api/tasks/:id", (req, res) => {
  const taskId = parseTaskId(req, res);
  if (!taskId) return;

  const existingTask = findTaskById(taskId);
  if (!existingTask) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(existingTask);
});

app.post("/api/tasks", (req, res) => {
  const { title, description } = req.body || {};

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask = {
    id: nextTaskId++,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  taskStore.push(newTask);
  res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
  const taskId = parseTaskId(req, res);
  if (!taskId) return;

  const existingTask = findTaskById(taskId);
  if (!existingTask) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, completed } = req.body || {};

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "Title must be a non-empty string" });
    }
    existingTask.title = title.trim();
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      return res.status(400).json({ message: "Description must be a string" });
    }
    existingTask.description = description.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ message: "Completed must be a boolean" });
    }
    existingTask.completed = completed;
  }

  existingTask.updatedAt = new Date().toISOString();

  res.json(existingTask);
});

app.delete("/api/tasks/:id", (req, res) => {
  const taskId = parseTaskId(req, res);
  if (!taskId) return;

  const taskIndex = findTaskIndexById(taskId);
  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  taskStore.splice(taskIndex, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});