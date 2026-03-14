const express = require("express");
const router = express.Router();
const Task = require("../models/Task");


// GET all tasks
router.get("/", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});


// ADD new task
router.post("/", async (req, res) => {

    const task = new Task({
        title: req.body.title,
        completed: false
    });

    await task.save();
    res.json(task);

});


// DELETE task
router.delete("/:id", async (req, res) => {

    await Task.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted" });

});


// TOGGLE task completed
router.put("/:id", async (req, res) => {

    const task = await Task.findById(req.params.id);

    task.completed = !task.completed;

    await task.save();

    res.json(task);

});


module.exports = router;