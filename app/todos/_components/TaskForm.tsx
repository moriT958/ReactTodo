"use client";

import { useState } from "react";

type TaskFormProps = {
  onSubmit: (title: string) => void;
};

export const TaskForm = ({ onSubmit }: TaskFormProps) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit(title.trim());
      setTitle("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 p-4 bg-gray-50 border border-gray-300 rounded-lg shadow-sm transition-shadow focus-within:shadow-md focus-within:border-gray-400 dark:bg-zinc-800 dark:border-zinc-600"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="タイトル"
        className="flex-1 px-4 py-2 text-base text-gray-900 bg-white border border-gray-300 rounded outline-none transition-all hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-zinc-700 dark:text-zinc-100 dark:border-zinc-500"
      />
      <button
        type="submit"
        className="px-4 py-2 text-sm font-medium text-white bg-gray-700 rounded shadow-sm hover:bg-gray-600 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all dark:bg-zinc-600 dark:hover:bg-zinc-500"
      >
        + タスクを追加
      </button>
    </form>
  );
};
