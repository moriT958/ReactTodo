import type { Task } from "../lib/taskRepository";
import { TaskItem } from "./TaskItem";
import styles from "./TaskList.module.css";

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
    return <p className={styles.emptyMessage}>タスクが存在しません</p>;
  }

  return (
    <div className={styles.todoList}>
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
