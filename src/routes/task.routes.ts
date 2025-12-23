// src/routes/task.routes.ts
import { Router } from "express";
import {
  createTask,
  updateTask,
  getTasks,
} from "../controllers/task.controller.js";
import type { CreateTaskUseCase } from "../application/use-cases/createTask.usecase.js";
import type { UpdateTaskUseCase } from "../application/use-cases/updateTask.usecase.js";
import type { GetTasksUseCase } from "../application/use-cases/getTasks.usecase.js";

export function buildTaskRoutes(deps: {
  createTaskUC: CreateTaskUseCase;
  updateTaskUC: UpdateTaskUseCase;
  getTasksUC: GetTasksUseCase;
}): Router {
  const router = Router();

  router.post("/tasks", createTask(deps.createTaskUC));
  router.get("/tasks", getTasks(deps.getTasksUC));
  router.put("/tasks/:id", updateTask(deps.updateTaskUC));

  return router;
}
