import {
  getAllTaskModel,
  getTaskByIdModel,
  createTaskModel,
  updateTaskModel,
  deleteTaskModel,
  updateTaskStateModel,
} from "../model/task.model.js";
export const getAllTasks = (req, res) => {
  getAllTaskModel((err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database query error" });
    }
    res.json(results);
  });
};

export const getTaskById = (req, res) => {
  const taskId = req.params.id;
  getTaskByIdModel(taskId, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database query error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(results[0]);
  });
};

export const createTask = (req, res) => {
  const body = req.body;
  createTaskModel(body, (err, results) => {
    console.log(body)
    if (err) {
      return res.status(500).json({ error: "Database insert error" });
    }
    res
      .status(201)
      .json({ message: "Task created successfully", taskId: results.insertId });
  });
};


export const updateTask = (req, res) => {
  const taskId = req.params.id;
  const body = req.body;
  updateTaskModel(taskId, body, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database update error" });
    }
    res.json({ message: "Task updated successfully" });
  });
};

export const deleteTask = (req, res) => {
  const taskId = req.params.id;
  deleteTaskModel(taskId, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database delete error" });
    }
    res.json({ message: "Task deleted successfully" });
  });
};
export const updateTaskState = (req, res) => {
  const taskId = req.params.id;
  const { state } = req.body;
  updateTaskStateModel(taskId, state, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database update error" });
    }
    res.json({ message: "Task state updated successfully" });
  });
};