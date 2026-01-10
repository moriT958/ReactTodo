"use client";

import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";
import { useTasks } from "../_lib/hooks";
import { firebaseTaskRepository } from "../_lib/firebase";

export const TodoPageClient = () => {
  const { tasks, loading, addTask, updateTitle, completeTask, deleteTask } =
    useTasks(firebaseTaskRepository);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-100 text-lg text-gray-600 dark:text-zinc-400">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-xl w-full mx-auto p-6 bg-gray-100 rounded-xl shadow-lg flex flex-col gap-6 min-h-100 dark:bg-zinc-900">
      <h1 className="text-3xl font-bold text-gray-900 pb-4 border-b-2 border-gray-300 tracking-tight dark:text-zinc-100 dark:border-zinc-600">
        Todo App
      </h1>
      <TaskForm onSubmit={addTask} />
      <TaskList
        tasks={tasks}
        onUpdate={updateTitle}
        onComplete={completeTask}
        onDelete={deleteTask}
      />
    </div>
  );
};
