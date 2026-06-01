const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());

// 🔥 FIX CORS
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(helmet());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Task Management API Running",
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

module.exports = app;