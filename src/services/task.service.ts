import type { Task, TaskRepository } from "../repositories/task.repository.js";

export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  createTask(title: string): Task {
    return this.taskRepository.create(title);
  }

  getAllTasks(): Task[] {
    return this.taskRepository.findAll();
  }
}
