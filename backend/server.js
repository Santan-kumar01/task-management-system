const express = require("express");
const cors = require("cors");

const authRoutes = require("./src/routes/authRoutes");
const taskRoutes = require("./src/routes/taskRoutes");

const app = express();

app.use(express.json());
app.use(cors());

// 🔥 Swagger (SAFE LOADING)
try {
  const setupSwagger = require("./src/config/swagger");
  setupSwagger(app);
} catch (error) {
  console.log("⚠ Swagger not loaded:", error.message);
}

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});