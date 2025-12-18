## Why This Code Is Bad (INTENTIONALLY)

### 1. Controller does EVERYTHING

- Validation
- Business rules
- Data creation
- Persistence
- Response formatting

One change = one big risk.

---

### 2. No Reusability

Want another API?

- You’ll **copy-paste logic**
- Bugs will duplicate

---

### 3. Impossible to Test Properly

To test task creation you must:

- Start server
- Hit HTTP endpoint
- Mock nothing

No unit tests possible.

---

### 4. Tight Coupling

- Express is everywhere
- Data format is locked
- No way to replace DB later

---

## What You Should Internalize From Stage 0

This stage teaches **pain**, not patterns.

When later stages introduce:

- services
- repositories
- DI
- clean architecture

You’ll **feel the relief**, not just understand it theoretically.
