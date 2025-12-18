// src/controllers/task.controller.ts
import type { Request, Response } from "express";
import { TaskService } from "../services/task.service.js";
import { PostgresTaskRepository } from "../repositories/postgresTask.repository.js";

// import { InMemoryTaskRepository } from "../repositories/inMemoryTask.repository.js";
// const taskRepository = new InMemoryTaskRepository();

// import { MongoTaskRepository } from "../repositories/mongoTask.repository.js";
// const taskRepository = new MongoTaskRepository();

const taskRepository = new PostgresTaskRepository();

const taskService = new TaskService(taskRepository);

export const createTask = async (req: Request, res: Response) => {
  if (!req.body.title)
    return res.status(400).json({ error: "TItle is required" });
  const task = await taskService.createTask(req.body.title);
  return res.status(201).json({
    message: "Task created",
    data: task,
  });
};

export const getTasks = async (_req: Request, res: Response) => {
  const tasks = await taskService.getAllTasks();
  return res.status(200).json({
    data: tasks,
  });
};
