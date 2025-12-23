// src/infrastructure/repositories/postgresTask.repository.ts
import { Task } from "../../domain/entities/task.entity.js";
import type { PrismaClient } from "../../generated/prisma/client.js";
import type { TaskRepository } from "../../interfaces/repositories/task.repository.js";

export class PostgresTaskRepository implements TaskRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async create(title: string): Promise<Task> {
    const task = await this.prisma.task.create({
      data: { title },
    });
    return task as unknown as Task;
  }

  async findAll(): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany();
    return tasks as unknown as Task[];
  }

  async findById(id: string): Promise<Task | null> {
    const doc = await this.prisma.task.findFirst({
      where: { id: Number(id) },
    });
    if (!doc) return null;
    return new Task(String(doc.id), doc.title, doc.completed, doc.createdAt);
  }

  async save(task: Task): Promise<Task | null> {
    const doc = await this.prisma.task.update({
      where: { id: Number(task.id) },
      data: { title: task.title, completed: task.completed },
    });
    return new Task(String(doc.id), doc.title, doc.completed, doc.createdAt);
  }
}
