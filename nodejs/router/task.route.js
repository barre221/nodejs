import express from "express";
import {
 getAllTasks,
 getTaskById,
 createTask,
 updateTask,
 deleteTask,
 updateTaskState,
} from "../controller/task.controller.js";

const router = express.Router();
router.get("/tasks", getAllTasks);
router.get("/tasks/:id", getTaskById);
router.post("/tasks", createTask);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);
router.put("/tasks/:id/state", updateTaskState);
export default router;