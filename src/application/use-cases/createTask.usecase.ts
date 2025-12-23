// src/application/use-cases/createTask.usecase.ts
import type { TaskRepository } from "../../interfaces/repositories/task.repository.js";

export class CreateTaskUseCase {
  constructor(public readonly taskRepository: TaskRepository) {}

  async execute(title: string) {
    if (!title.trim()) {
      throw new Error("Title cannot be empty");
    }
    return this.taskRepository.create(title);
  }
}
