// src/repositories/postgresTask.repository.ts
import type { PrismaClient } from "../generated/prisma/client.js";
import type { Task, TaskRepository } from "./task.repository.js";

export class PostgresTaskRepository implements TaskRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async create(title: string): Promise<Task> {
    const task = await this.prisma.task.create({ data: { title } });
    return task as unknown as Task;
  }

  async findAll(): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany();
    return tasks as unknown as Task[];
  }
}
