// src/index.ts
import express from "express";
import { createTask, getTasks } from "./controllers/task.controller.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

await mongoose.connect(process.env.MONGO_URI!);

const app = express();
app.use(express.json());

app.post("/tasks", createTask);
app.get("/tasks", getTasks);

app.listen(3000, () => console.log(`Server running on http://localhost:3000`));
