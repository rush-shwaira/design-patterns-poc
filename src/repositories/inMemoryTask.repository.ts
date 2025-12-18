// src/repositories/inMemoryTask.repository.ts
import type { Task, TaskRepository } from "./task.repository.js";

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];
  async create(title: string): Promise<Task> {
    const task: Task = {
      id: "" + (this.tasks.length += 1),
      title,
      completed: false,
      createdAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }

  async findAll(): Promise<Task[]> {
    return this.tasks;
  }
}
