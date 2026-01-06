// task model
export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: number;
  updatedAt: number;
};

// タスクのステータス
export type TaskStatus =
  | "Todo" // 未着手
  | "Completed"; // 完了

// task model repository
export type TaskRepository = {
  // 全てのタスクを取得
  getAll(): Promise<Task[]>;
  // タスクを新規作成
  create(title: string): Promise<Task>;
  // タスクを編集
  update(id: string, updates: Partial<Task>): Promise<Task>;
  // タスクを削除
  delete(id: string): Promise<void>;
};
