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
