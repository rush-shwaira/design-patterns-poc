// src/repositories/task.repository.ts
export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
};

export interface TaskRepository {
  create(title: string): Promise<Task>;
  findAll(): Promise<Task[]>;
}
