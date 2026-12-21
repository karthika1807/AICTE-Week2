
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Task = require("./models/Task");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

// Middleware
app.use(express.json());

// Debug: Check incoming requests
app.use((req, res, next) => {
    console.log("INCOMING REQUEST:", req.method, req.url);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to AICTE Week 2 Backend!");
});

// Authentication API
app.use("/api/auth", authRoutes);

// Notes API
app.use("/api/notes", (req, res, next) => {
    console.log("NOTES ROUTE REACHED:", req.method, req.url);
    next();
}, noteRoutes);

// ===============================
// TO-DO LIST REST API
// ===============================

// GET - View all tasks
app.get("/api/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Add a task
app.post("/api/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const newTask = new Task({
            title: title.trim()
        });

        const savedTask = await newTask.save();

        res.status(201).json({
            message: "Task added successfully",
            task: savedTask
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT - Update a task
app.put("/api/tasks/:id", async (req, res) => {
    try {
        const { title, completed } = req.body;
        const updates = {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    message: "Valid task title is required"
                });
            }
            updates.title = title.trim();
        }

        if (completed !== undefined) {
            if (typeof completed !== "boolean") {
                return res.status(400).json({
                    message: "Completed must be true or false"
                });
            }
            updates.completed = completed;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Provide a field to update"
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task updated successfully",
            task: updatedTask
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE - Delete a task
app.delete("/api/tasks/:id", async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully",
            task: deletedTask
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ===============================
// CONNECT TO MONGODB
// ===============================

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
