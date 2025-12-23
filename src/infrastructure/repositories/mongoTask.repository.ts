// src/infrastructure/repositories/mongoTask.repository.ts
import type { Model } from "mongoose";
import type { TaskRepository } from "../../interfaces/repositories/task.repository.js";
import { Task } from "../../domain/entities/task.entity.js";

export class MongoTaskRepository implements TaskRepository {
  private taskModel: Model<any>;

  constructor(taskModel: Model<any>) {
    this.taskModel = taskModel;
  }

  async create(title: string): Promise<Task> {
    const doc = await this.taskModel.create({
      title,
      completed: false,
      createdAt: new Date(),
    });
    return {
      id: String(doc._id),
      title: doc.title!,
      completed: doc.completed || false,
      createdAt: doc.createdAt!,
    } as Task;
  }
  async findAll(): Promise<Task[]> {
    const docs = await this.taskModel.find();
    return docs.map((doc) => ({
      id: String(doc._id),
      title: doc.title!,
      completed: doc.completed || false,
      createdAt: doc.createdAt!,
    })) as Task[];
  }

  async findById(id: string): Promise<Task | null> {
    const doc = await this.taskModel.findById(id);
    if (!doc) return null;
    return new Task(
      String(doc._id),
      doc.title,
      doc.complete || false,
      doc.createdAt
    );
  }

  async save(task: Task): Promise<Task | null> {
    const doc = await this.taskModel.findByIdAndUpdate(
      task.id,
      { $set: { title: task.title, completed: task.completed } },
      { new: true }
    );
    return new Task(
      String(doc._id),
      doc.title,
      doc.completed || false,
      doc.createdAt
    );
  }
}
