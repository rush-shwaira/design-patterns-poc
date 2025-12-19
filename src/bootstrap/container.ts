// src/bootstrap/container.ts
import type { TaskRepository } from "../repositories/task.repository.js";
import { TaskService } from "../services/task.service.js";
import { InMemoryTaskRepository } from "../repositories/inMemoryTask.repository.js";
import { MongoTaskRepository } from "../repositories/mongoTask.repository.js";
import { PostgresTaskRepository } from "../repositories/postgresTask.repository.js";

import dotenv from "dotenv";
dotenv.config();

export function buildTaskService(): TaskService {
  let repository: TaskRepository;

  switch (process.env.DB_TYPE) {
    case "mongo":
      repository = new MongoTaskRepository();
      break;
    case "postgres":
      repository = new PostgresTaskRepository();
      break;
    default:
      repository = new InMemoryTaskRepository();
  }
  return new TaskService(repository);
}
