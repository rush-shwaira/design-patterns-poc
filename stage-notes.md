# Service Layer Pattern

## What You Learned (Very Important)

### 1. Controllers Are Now Thin

They:

- accept HTTP
- delegate logic
- return response

They are **replaceable** (REST → GraphQL → RPC).

---

### 2. Business Logic Is Reusable

Tomorrow you can:

- call `TaskService` from a cron job
- use it in tests
- reuse it in another API

---

### 3. Still NOT Perfect (And That’s Intentional)

Problems that remain:

- Service creates its own DB
- Hard to swap DB
- Hard to mock service dependencies

These pain points lead **naturally** to Stage 2.

---

---

Here’s a **clean, compact version** with **no important loss**, just redundancy removed and ideas merged.
Tone is **generic first person**, as asked.

---

## Problems Fixed While Switching DB (In-Memory → MongoDB)

### Async propagation across layers

MongoDB (via Mongoose) is fully async, so the entire call chain had to become async:

```
Repository → Service → Controller
```

I fixed this by:

- returning `Promise<Task>` from repositories
- awaiting calls in services
- awaiting calls in controllers

If even one layer stayed synchronous, the abstraction would break.

---

### Normalizing `id` to `string`

Mongo uses `ObjectId`, which is non-numeric and non-portable.
Converting it inside the repository:

```ts
id: String(doc._id);
```

kept the domain model DB-agnostic:

- services don’t care about the DB
- controllers don’t care about the DB
- only the repository adapts

This is the correct architectural boundary.

---

### Correct placement of DB connection

Moving the Mongo connection to `index.ts`:

```ts
await mongoose.connect(process.env.MONGO_URI!);
```

was necessary because:

- DB connection is an **application bootstrap concern**
- repositories should not manage connections
- services should remain infrastructure-free

This aligns with Clean Architecture principles.

---

### `.js` extensions in imports

Using `.js` in imports:

```ts
import { TaskService } from "../services/task.service.js";
```

is required when running TS via `tsx` with ES modules.
This is a **Node runtime rule**, not a TypeScript issue.

---

## Core Lessons from Stage 2

### Async must be designed from day one

Once a real DB is introduced:

- sync abstractions stop being valid
- async behavior must propagate upward

Repository contracts should assume async from the start.

---

### Infrastructure changes affect types

The type change (`Task.id`) didn’t happen randomly — it was caused by infrastructure.
Good architecture contains this impact to a **small, predictable blast radius**, which is expected and acceptable.

---

### DB-agnostic ≠ DB-ignorant

Being DB-agnostic still required:

- understanding Mongo behavior
- adapting repository outputs
- normalizing the domain shape

Abstraction hides differences, it doesn’t deny them.

---

### Stage 2 intentionally introduces new pain

This line made it obvious:

```ts
const taskRepository = new MongoTaskRepository();
```

I now feel:

- wiring logic scattered
- environment switching friction
- growing constructor chains

This pain is intentional and signals readiness for **Dependency Injection**.

---

---

## Problems fixed while changing DB (In memory to Mongo)

### env file not loaded when relying on node's deafult loader

- Better to use dotenv

### Many issues mostly related to prisma config

- Fixed as documents in POC project(Notes)
