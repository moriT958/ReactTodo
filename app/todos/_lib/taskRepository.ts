// task model
export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: number;
  updatedAt: number;
};

export type TaskStatus = "Todo" | "Completed";

// task model repository
export type TaskRepository = {
  getAll(): Promise<Task[]>;
  getById(id: string): Promise<Task | null>;
  create(title: string): Promise<Task>;
  update(id: string, updates: Partial<Task>): Promise<Task>;
  delete(id: string): Promise<void>;
};
