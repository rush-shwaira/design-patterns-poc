// src/index.ts
import express from "express";
import mongoose from "mongoose";
import { createTask, getTasks } from "./controllers/task.controller.js";
import { buildTaskService } from "./bootstrap/container.js";
import dotenv from "dotenv";
dotenv.config();

await mongoose.connect(process.env.MONGO_URI!);

const app = express();
app.use(express.json());

const taskService = buildTaskService();

app.post("/tasks", createTask(taskService));
app.get("/tasks", getTasks(taskService));

app.listen(3000, () => console.log(`Server running on http://localhost:3000`));
