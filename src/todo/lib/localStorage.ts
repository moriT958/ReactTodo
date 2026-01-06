import type { Task, TaskRepository } from "./taskRepository";

const STORAGE_KEY = "tasks";

// localStorage を使用した TaskRepository インタフェースの実装
export const newLocalStorageTaskRepository = (): TaskRepository => {
  return {
    getAll: async (): Promise<Task[]> => {
      const stored = localStorage.getItem(STORAGE_KEY);
      const tasks = stored ? JSON.parse(stored) : [];
      return tasks;
    },

    create: async (title: string): Promise<Task> => {
      const stored = localStorage.getItem(STORAGE_KEY);
      const tasks = stored ? JSON.parse(stored) : []; // null check
      const newTask: Task = {
        id: crypto.randomUUID(),
        title,
        status: "Todo",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const updatedTasks = [...tasks, newTask];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
      return newTask;
    },

    update: async (id: string, updates: Partial<Task>): Promise<Task> => {
      const stored = localStorage.getItem(STORAGE_KEY);
      const tasks: Task[] = stored ? JSON.parse(stored) : [];
      const index = tasks.findIndex((task) => task.id === id);
      if (index === -1) {
        throw new Error(`Task with id ${id} not found`);
      }
      const updatedTask: Task = {
        ...tasks[index],
        ...updates,
        updatedAt: Date.now(),
      };
      const updatedTasks = [...tasks];
      updatedTasks[index] = updatedTask;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
      return updatedTask;
    },

    delete: async (id: string): Promise<void> => {
      const stored = localStorage.getItem(STORAGE_KEY);
      const tasks: Task[] = stored ? JSON.parse(stored) : [];
      const updatedTasks = tasks.filter((task) => task.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
    },
  };
};
