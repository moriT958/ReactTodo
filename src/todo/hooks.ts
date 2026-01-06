import { useEffect, useState } from "react";
import type { Task, TaskRepository } from "./lib/taskRepository";

export const useTasks = (repository: TaskRepository) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // TaskRepository の副作用
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const loadedTasks = await repository.getAll();
        setTasks(loadedTasks);
      } catch (err) {
        console.error("Failed to load tasks:", err);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, [repository]); // repository を依存配列に設定

  // タスクを追加するフック
  const addTask = async (title: string) => {
    try {
      const newTask = await repository.create(title);
      setTasks((prev) => [...prev, newTask]);
    } catch (err) {
      console.error(err);
    }
  };

  // タスクのタイトルを編集するフック
  const updateTitle = async (id: string, updates: Partial<Task>) => {
    try {
      const updatedTask = await repository.update(id, updates);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task)),
      );
    } catch (err) {
      console.error(err);
    }
  };

  // タスクの完了・未完了を変更するフック
  const toggleTaskState = async (id: string) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) {
        throw new Error(`Task with id ${id} not found`);
      }
      const newStatus = task.status === "Todo" ? "Completed" : "Todo";

      // API 呼び出しの前に UI を更新
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, status: newStatus, updatedAt: Date.now() } : t,
        ),
      );

      await repository.update(id, { status: newStatus });
    } catch (err) {
      console.error(err);
      // エラー時はロールバック
      try {
        const loadedTasks = await repository.getAll();
        setTasks(loadedTasks);
      } catch (rollbackErr) {
        console.error("Failed to rollback:", rollbackErr);
      }
    }
  };

  // タスクを削除するフック
  const deleteTask = async (id: string) => {
    try {
      await repository.delete(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return {
    tasks,
    loading,
    addTask,
    updateTitle,
    completeTask: toggleTaskState,
    deleteTask,
  };
};
