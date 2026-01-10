"use client";

import Link from "next/link";
import { useTask } from "../_lib/hooks";
import { firebaseTaskRepository } from "../_lib/firebase";

type Props = {
  id: string;
};

export const TaskDetailClient = ({ id }: Props) => {
  const { task, loading } = useTask(firebaseTaskRepository, id);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-75 text-lg text-gray-600 dark:text-zinc-400">
        Loading...
      </div>
    );
  }

  if (!task) {
    return (
      <div className="max-w-xl mx-auto p-6 text-center">
        <p className="text-lg text-gray-600 mb-4 dark:text-zinc-400">
          Task not found
        </p>
        <Link
          href="/todos"
          className="text-blue-600 hover:underline dark:text-blue-400"
        >
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg dark:bg-zinc-800">
      <Link
        href="/todos"
        className="text-blue-600 hover:underline mb-6 inline-block dark:text-blue-400"
      >
        ← Back to list
      </Link>

      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-zinc-100">
        {task.title}
      </h1>

      <dl className="space-y-4 text-gray-600 dark:text-zinc-300">
        <div>
          <dt className="font-medium text-gray-900 dark:text-zinc-100">
            Status
          </dt>
          <dd
            className={
              task.status === "Completed"
                ? "text-green-600 dark:text-green-400"
                : "text-yellow-600 dark:text-yellow-400"
            }
          >
            {task.status === "Completed" ? "完了" : "未完了"}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-gray-900 dark:text-zinc-100">
            Created
          </dt>
          <dd>{new Date(task.createdAt).toLocaleString("ja-JP")}</dd>
        </div>
        <div>
          <dt className="font-medium text-gray-900 dark:text-zinc-100">
            Updated
          </dt>
          <dd>{new Date(task.updatedAt).toLocaleString("ja-JP")}</dd>
        </div>
      </dl>
    </div>
  );
};
