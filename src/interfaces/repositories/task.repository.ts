// src/interfaces/repositories/task.repository.ts
import type { Task } from "../../domain/entities/task.entity.js";

export interface TaskRepository {
  create(title: string): Promise<Task>;
  findAll(): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  save(task: Task): Promise<Task | null>;
}
