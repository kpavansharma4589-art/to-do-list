const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));   // VERY IMPORTANT

mongoose.connect("mongodb://localhost:27017/todo");

app.use("/tasks", taskRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});