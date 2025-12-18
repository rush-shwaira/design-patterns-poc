// src/repositories/postgresTask.repository.ts
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import type { Task, TaskRepository } from "./task.repository.js";
import dotenv from "dotenv";
dotenv.config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

export class PostgresTaskRepository implements TaskRepository {
  async create(title: string): Promise<Task> {
    const task = await prisma.task.create({ data: { title } });
    return task as unknown as Task;
  }

  async findAll(): Promise<Task[]> {
    const tasks = await prisma.task.findMany();
    return tasks as unknown as Task[];
  }
}
