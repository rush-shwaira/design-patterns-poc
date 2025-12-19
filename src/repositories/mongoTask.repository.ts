// src/repositories/mongoTask.repository.ts
import type { Model } from "mongoose";
import type { Task, TaskRepository } from "./task.repository.js";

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
    };
  }
  async findAll(): Promise<Task[]> {
    const docs = await this.taskModel.find();
    return docs.map((doc) => ({
      id: String(doc._id),
      title: doc.title!,
      completed: doc.completed || false,
      createdAt: doc.createdAt!,
    }));
  }
}
