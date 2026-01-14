import Task from "../model/taskModel.js";
import Employee from "../model/employeeModel.js";

// Create a new task
export const createTask = async (req, res) => {
    try {
        const { title, description, dueDate, assignedTo } = req.body;

        // Verify employee exists
        const employee = await Employee.findById(assignedTo);
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }

        const newTask = new Task({ title, description, dueDate, assignedTo });
        await newTask.save();
        res.status(201).json({ message: "Task created successfully", task: newTask });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

// Get all tasks
export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find().populate("assignedTo", "name email designation");
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

// Get task by ID
export const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id).populate("assignedTo", "name email designation");
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

// Update task
export const updateTask = async (req, res) => {
    try {
        // If reassigning, verify new employee exists
        if (req.body.assignedTo) {
            const employee = await Employee.findById(req.body.assignedTo);
            if (!employee) {
                return res.status(404).json({ message: "Employee not found" });
            }
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ).populate("assignedTo", "name email designation");

        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task updated", task: updatedTask });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

// Delete task
export const deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};
