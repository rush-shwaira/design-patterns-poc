// src/controllers/task.controller.ts
import type { Request, Response } from "express";
import { TaskService } from "../services/task.service.js";

export const createTask =
  (taskService: TaskService) => async (req: Request, res: Response) => {
    if (!req.body.title)
      return res.status(400).json({ error: "TItle is required" });
    const task = await taskService.createTask(req.body.title);
    return res.status(201).json({
      message: "Task created",
      data: task,
    });
  };

export const getTasks =
  (taskService: TaskService) => async (_req: Request, res: Response) => {
    const tasks = await taskService.getAllTasks();
    return res.status(200).json({
      data: tasks,
    });
  };
