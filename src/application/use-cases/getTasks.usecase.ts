// src/application/use-cases/getTasks.usecase.ts
import type { TaskRepository } from "../../interfaces/repositories/task.repository.js";

export class GetTasksUseCase {
  constructor(public readonly taskRepository: TaskRepository) {}
  async execute() {
    return this.taskRepository.findAll();
  }
}
