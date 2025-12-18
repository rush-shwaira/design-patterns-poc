// src/index.ts
import express from "express";
import type { Request, Response } from "express";

const app = express();
app.use(express.json());

const tasks: any[] = [];

app.post("/tasks", (req: Request, res: Response) => {
  if (!req.body.title)
    return res.status(400).json({ error: "Title is required" });

  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false,
    createdAt: new Date(),
  };

  tasks.push(newTask);

  return res.status(200).json({
    message: "Task added",
    data: newTask,
  });
});

app.listen(3000, () => console.log(`Listening on 3000`));
