"use client";

import type { Task } from "../_lib/taskRepository";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TaskList = ({
  tasks,
  onUpdate,
  onComplete,
  onDelete,
}: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <p className="py-10 px-6 text-center text-lg text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 dark:bg-zinc-800 dark:border-zinc-600 dark:text-zinc-400">
        タスクが存在しません
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onComplete={onComplete}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
