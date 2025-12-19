// src/bootstrap/container.ts
import { TaskService } from "../services/task.service.js";
import { InMemoryTaskRepository } from "../repositories/inMemoryTask.repository.js";
import { MongoTaskRepository } from "../repositories/mongoTask.repository.js";
import { PostgresTaskRepository } from "../repositories/postgresTask.repository.js";
import { createDbClient } from "./database.js";

import dotenv from "dotenv";
dotenv.config();

export async function buildTaskService(): Promise<TaskService> {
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

  return new TaskService(repository);
}
