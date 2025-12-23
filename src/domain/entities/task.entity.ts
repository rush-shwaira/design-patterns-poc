// src/domain/entities/task.entity.ts
export class Task {
  constructor(
    public readonly id: string, // Prevent reassignment
    private _title: string,
    private _completed: boolean,
    public readonly createdAt: Date
  ) {}

  get title(): string {
    return this._title;
  }
  get completed(): boolean {
    return this._completed;
  }

  update(title: string, completed: boolean): void {
    if (!title.trim()) {
      throw new Error("Title cannot be empty");
    }
    this._title = title;
    this._completed = completed;
  }

  toggleCompleted(): void {
    this._completed = !this._completed;
  }
}
