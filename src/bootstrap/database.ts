// src/bootstrap/database.ts
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

let dbClient: any;

export async function createDbClient() {
  if (dbClient) return dbClient;
  const dbType = process.env.DB_TYPE;
  switch (dbType?.toLowerCase()) {
    case "postgres": {
      const adapter = new PrismaPg({
        connectionString: process.env.DATABASE_URL!,
      });
      dbClient = new PrismaClient({ adapter });
      await dbClient.$connect();
      console.log(`Connected to Postgres`);
      break;
    }
    case "mongo": {
      await mongoose.connect(process.env.MONGO_URI!);
      dbClient = createTaskModel();
      console.log(`Connected to MongoDB`);
      break;
    }
    default: {
      dbClient = null;
      console.log(`Connected to In-memory DB`);
    }
  }
  return dbClient;
}

function createTaskModel() {
  const taskSchema = new mongoose.Schema({
    title: String,
    completed: Boolean,
    createdAt: Date,
  });
  return mongoose.model("Task", taskSchema);
}
