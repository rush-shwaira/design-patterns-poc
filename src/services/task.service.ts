// src/services/task.service.ts
import type { Task, TaskRepository } from "../repositories/task.repository.js";

export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async createTask(title: string): Promise<Task> {
    return await this.taskRepository.create(title);
  }

  async getAllTasks(): Promise<Task[]> {
    return await this.taskRepository.findAll();
  }
}
