// src/infrastructure/repositories/inMemoryTask.repository.ts
import { Task } from "../../domain/entities/task.entity.js";
import type { TaskRepository } from "../../interfaces/repositories/task.repository.js";

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];
  async create(title: string): Promise<Task> {
    const task = new Task(
      "" + (this.tasks.length += 1),
      title,
      false,
      new Date()
    );
    this.tasks.push(task);
    return task;
  }

  async findAll(): Promise<Task[]> {
    return this.tasks;
  }

  async save(task: Task): Promise<Task | null> {
    this.tasks = this.tasks.map((t) => (t.id === task.id ? task : t));
    return task;
  }

  async findById(id: string): Promise<Task | null> {
    return this.tasks.find((t) => t.id === id) || null;
  }
}
