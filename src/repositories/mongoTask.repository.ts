// src/repositories/mongoTask.repository.ts
import mongoose from "mongoose";
import type { Task, TaskRepository } from "./task.repository.js";

const taskSchema = new mongoose.Schema({
  title: String,
  completed: Boolean,
  createdAt: Date,
});

const TaskModel = mongoose.model("Task", taskSchema);

export class MongoTaskRepository implements TaskRepository {
  async create(title: string): Promise<Task> {
    const doc = await TaskModel.create({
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
    const docs = await TaskModel.find();
    return docs.map((doc) => ({
      id: String(doc._id),
      title: doc.title!,
      completed: doc.completed || false,
      createdAt: doc.createdAt!,
    }));
  }
}
