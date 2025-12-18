import type { Request, Response } from "express";
import { TaskService } from "../services/task.service.js";
import { InMemoryTaskRepository } from "../repositories/inMemoryTask.repository.js";

const taskRepository = new InMemoryTaskRepository();
const taskService = new TaskService(taskRepository);

export const createTask = (req: Request, res: Response) => {
  if (!req.body.title)
    return res.status(400).json({ error: "TItle is required" });
  const task = taskService.createTask(req.body.title);
  return res.status(201).json({
    message: "Task created",
    data: task,
  });
};

export const getTasks = (_req: Request, res: Response) => {
  const tasks = taskService.getAllTasks();
  return res.status(200).json({
    data: tasks,
  });
};
