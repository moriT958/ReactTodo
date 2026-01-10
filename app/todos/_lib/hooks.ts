"use client";

import { useEffect, useState } from "react";
import type { Task, TaskRepository } from "./taskRepository";

export const useTasks = (repository: TaskRepository) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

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
  }, [repository]);

  const addTask = async (title: string) => {
    try {
      const newTask = await repository.create(title);
      setTasks((prev) => [...prev, newTask]);
    } catch (err) {
      console.error(err);
    }
  };

  const updateTitle = async (id: string, updates: Partial<Task>) => {
    try {
      const updatedTask = await repository.update(id, updates);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTaskState = async (id: string) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) {
        throw new Error(`Task with id ${id} not found`);
      }
      const newStatus = task.status === "Todo" ? "Completed" : "Todo";

      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, status: newStatus, updatedAt: Date.now() } : t
        )
      );

      await repository.update(id, { status: newStatus });
    } catch (err) {
      console.error(err);
      try {
        const loadedTasks = await repository.getAll();
        setTasks(loadedTasks);
      } catch (rollbackErr) {
        console.error("Failed to rollback:", rollbackErr);
      }
    }
  };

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

export const useTask = (repository: TaskRepository, id: string) => {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTask = async () => {
      try {
        const loadedTask = await repository.getById(id);
        setTask(loadedTask);
      } catch (err) {
        console.error("Failed to load task:", err);
      } finally {
        setLoading(false);
      }
    };

    loadTask();
  }, [repository, id]);

  return { task, loading };
};
