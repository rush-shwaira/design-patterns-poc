export type Task = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
};

export interface TaskRepository {
  create(title: string): Task;
  findAll(): Task[];
}
