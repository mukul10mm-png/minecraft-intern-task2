const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Memory-based storage bypass (No MongoDB connection required!)
let mockDatabase = [
  { _id: "1", text: "Welcome to your offline task tracker!" }
];

console.log("🚀 Network-Proof Local Memory Mode Activated!");

// Route: Add new task
app.post("/add", (req, res) => {
  const newTask = {
    _id: String(Date.now()),
    text: req.body.text
  };
  mockDatabase.push(newTask);
  console.log("Task added to local memory:", newTask);
  res.send(newTask);
});

// Route: Get all tasks
app.get("/tasks", (req, res) => {
  res.send(mockDatabase);
});

app.listen(5000, () => console.log("Server running on port 5000"));