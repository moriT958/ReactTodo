"use client";

import { useState } from "react";
import Link from "next/link";
import type { Task } from "../_lib/taskRepository";

type TaskItemProps = {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TaskItem = ({
  task,
  onUpdate,
  onComplete,
  onDelete,
}: TaskItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [titleEditing, setTitleEditing] = useState(task.title);

  const handleSave = () => {
    if (titleEditing.trim()) {
      onUpdate(task.id, { title: titleEditing.trim() });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setTitleEditing(task.title);
    setIsEditing(false);
  };

  const isCompleted = task.status === "Completed";

  return (
    <div className="flex items-center justify-between gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm transition-shadow hover:shadow-md dark:bg-zinc-800 dark:border-zinc-700">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onComplete(task.id)}
          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        />
        {isEditing ? (
          <input
            type="text"
            value={titleEditing}
            onChange={(ev) => setTitleEditing(ev.target.value)}
            onKeyDown={(ev) => {
              if (ev.key === "Enter") handleSave();
              if (ev.key === "Escape") handleCancel();
            }}
            autoFocus
            className="flex-1 px-3 py-1 text-base border border-gray-300 rounded outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-zinc-700 dark:border-zinc-500 dark:text-zinc-100"
          />
        ) : (
          <Link
            href={`/todos/${task.id}`}
            className={`flex-1 truncate hover:text-blue-600 dark:hover:text-blue-400 ${
              isCompleted
                ? "line-through text-gray-400 dark:text-zinc-500"
                : "text-gray-900 dark:text-zinc-100"
            }`}
          >
            {task.title}
          </Link>
        )}
      </div>

      <div className="flex gap-2 shrink-0">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="px-3 py-1 text-sm font-medium text-white bg-green-600 rounded hover:bg-green-500 transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded hover:bg-gray-300 transition-colors dark:bg-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-500"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded hover:bg-gray-300 transition-colors dark:bg-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-500"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-500 transition-colors"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};
