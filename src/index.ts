// src/index.ts
import express from "express";
import { createTask, getTasks } from "./controllers/task.controller.js";
import { buildTaskService } from "./bootstrap/container.js";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  const app = express();
  app.use(express.json());

  const taskService = await buildTaskService();

  app.post("/tasks", createTask(taskService));
  app.get("/tasks", getTasks(taskService));

  app.listen(3000, () => console.log(`Server running on http://localhost:3000`));
}

main().catch((err) => {
  console.error("Error starting server:", err);
  process.exit(1);
});