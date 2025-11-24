const express = require("express");
const router = express.Router();
const Task = require("../models/taskSchema");
const User = require("../models/user");
const authMiddleware = require("../middleware/authMiddleware")

router.use(authMiddleware);

router.post("/create", async (req, res) => {
  try {
    const { title, description, assigneeEmail, dueDate } = req.body;

    if (!title || !assigneeEmail || !dueDate) {
      return res.status(400).json({ message: "Title, assignee email, and due date are required" });
    }
    const assignee = await User.findOne({ email: assigneeEmail });

    if (!assignee) {
      return res.status(404).json({ message: "No user found with that email" });
    }

    const newTask = await Task.create({
      title,
      description,
      assignee: assignee._id,
      createdBy: req.user.id,
      dueDate
    });

    res.status(201).json({
      message: "Task created successfully",
      task: newTask
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/update/:id", async (req, res) => {
  try {
    const taskId = req.params.id;
    const { title, description, status, assigneeEmail, dueDate } = req.body;

    let task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    let assigneeId = task.assignee; 
    if (assigneeEmail) {
      const user = await User.findOne({ email: assigneeEmail });
      if (!user) {
        return res.status(404).json({ message: "Assignee email not found" });
      }
      assigneeId = user._id;
    }

    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    task.assignee = assigneeId;
    task.dueDate = dueDate || task.dueDate;

    await task.save();

    res.json({
      message: "Task updated successfully",
      task
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/update/:id", async (req, res) => {
  try {
    const { title, description, status, assigneeEmail, dueDate } = req.body;

    let task = await Task.findById(req.params.id);
    if (!task)
      return res.status(404).json({ message: "Task not found" });

    // Update assignee by email (optional)
    let assigneeId = task.assignee;
    if (assigneeEmail) {
      const user = await User.findOne({ email: assigneeEmail });
      if (!user) {
        return res
          .status(404)
          .json({ message: "Assignee email not found" });
      }
      assigneeId = user._id;
    }

    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    task.assignee = assigneeId;
    task.dueDate = dueDate || task.dueDate;

    await task.save();

    res.json({
      message: "Task updated",
      task,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const taskId = req.params.id;

    const deletedTask = await Task.findByIdAndDelete(taskId);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({
      message: "Task deleted successfully",
      deletedTask
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/my-tasks", async (req, res) => {
  try {
    const tasks = await Task.find({ createdBy: req.user.id })
      .populate("assignee", "name email");

    res.json(tasks);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/assigned-to-me", async (req, res) => {
  try {
    const tasks = await Task.find({ assignee: req.user.id })
      .populate("createdBy", "name email")
      .populate("assignee", "name email");

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
