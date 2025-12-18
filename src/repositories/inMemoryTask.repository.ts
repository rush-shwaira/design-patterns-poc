import type { Task, TaskRepository } from "./task.repository.js";

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];
  create(title: string): Task {
    const task: Task = {
      id: (this.tasks.length += 1),
      title,
      completed: false,
      createdAt: new Date(),
    };
    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks;
  }
}
