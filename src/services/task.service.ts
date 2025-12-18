type Task = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
};

const tasks: Task[] = [];

export class TaskService {
  createTask(title: string): Task {
    const newTask: Task = {
      id: tasks.length + 1,
      title,
      completed: false,
      createdAt: new Date(),
    };
    tasks.push(newTask);
    return newTask;
  }

  getAllTasks(): Task[] {
    return tasks;
  }
}
