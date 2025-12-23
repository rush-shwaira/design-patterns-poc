// src/application/use-cases/updateTask.usecase.ts
import type { TaskRepository } from "../../interfaces/repositories/task.repository.js";

export class UpdateTaskUseCase {
  constructor(public readonly taskRepository: TaskRepository) {}

  async execute(id: string, title: string, completed: boolean) {
    const task = await this.taskRepository.findById(id);
    if (!task) throw new Error("Task not found");
    task.update(title, completed);
    await this.taskRepository.save(task);
    return task;
  }
}
