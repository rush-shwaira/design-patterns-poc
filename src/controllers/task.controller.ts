// src/controllers/task.controller.ts
import type { Request, Response } from "express";
import type { CreateTaskUseCase } from "../application/use-cases/createTask.usecase.js";
import type { GetTasksUseCase } from "../application/use-cases/getTasks.usecase.js";
import type { UpdateTaskUseCase } from "../application/use-cases/updateTask.usecase.js";

export const createTask =
  (useCase: CreateTaskUseCase) => async (req: Request, res: Response) => {
    try {
      const task = await useCase.execute(req.body.title);
      res.status(201).json(task);
    } catch (error: any) {
      return res.status(400).json({ error: error?.message });
    }
  };

export const getTasks =
  (useCase: GetTasksUseCase) => async (_req: Request, res: Response) => {
    const tasks = await useCase.execute();
    return res.status(200).json(tasks);
  };

export const updateTask =
  (useCase: UpdateTaskUseCase) => async (req: Request, res: Response) => {
    try {
      const task = await useCase.execute(
        req.params.id!,
        req.body.title,
        req.body.completed
      );
      res.json(task);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  };
