// src/bootstrap/container.ts
import { InMemoryTaskRepository } from "../infrastructure/repositories/inMemoryTask.repository.js";
import { MongoTaskRepository } from "../infrastructure/repositories/mongoTask.repository.js";
import { PostgresTaskRepository } from "../infrastructure/repositories/postgresTask.repository.js";
import { createDbClient } from "./database.js";
import { CreateTaskUseCase } from "../application/use-cases/createTask.usecase.js";
import { GetTasksUseCase } from "../application/use-cases/getTasks.usecase.js";
import { UpdateTaskUseCase } from "../application/use-cases/updateTask.usecase.js";

import dotenv from "dotenv";
dotenv.config();

export async function buildTaskModule() {
  const dbClient = await createDbClient();
  let repository;

  const dbType = process.env.DB_TYPE;
  switch (dbType?.toLowerCase()) {
    case "mongo":
      repository = new MongoTaskRepository(dbClient);
      break;
    case "postgres":
      repository = new PostgresTaskRepository(dbClient);
      break;
    default:
      repository = new InMemoryTaskRepository();
  }

  return {
    createTaskUC: new CreateTaskUseCase(repository),
    getTasksUC: new GetTasksUseCase(repository),
    updateTaskUC: new UpdateTaskUseCase(repository),
  };
}
