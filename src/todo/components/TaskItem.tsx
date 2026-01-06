import { useState } from "react";
import type { Task } from "../lib/taskRepository";
import styles from "./TaskItem.module.css";

type TaskItemProps = {
  // タスクの情報
  task: Task;
  // 更新時に実行される関数
  onUpdate: (id: string, updates: Partial<Task>) => void;
  // 更新時に実行される関数
  onComplete: (id: string) => void;
  // 削除時に実行される関数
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
    <div className={styles.taskItem}>
      <div className={styles.taskContent}>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onComplete(task.id)}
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
          />
        ) : (
          <span className={`${styles.taskTitle} ${isCompleted ? styles.completed : ''}`}>
            {task.title}
          </span>
        )}
      </div>

      <div className={styles.todoActions}>
        {isEditing ? (
          <>
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => onDelete(task.id)}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
};
