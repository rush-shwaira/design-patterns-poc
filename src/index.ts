// src/index.ts
import express from "express";
import { buildTaskModule } from "./bootstrap/container.js";
import { buildTaskRoutes } from "./routes/task.routes.js";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  const app = express();
  app.use(express.json());

  const taskModule = await buildTaskModule();

  app.use(buildTaskRoutes(taskModule));

  app.listen(3000, () =>
    console.log(`Server running on http://localhost:3000`)
  );
}

main().catch((err) => {
  console.error("Error starting server:", err);
  process.exit(1);
});
