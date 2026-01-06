import { useState } from "react";
import styles from "./TaskForm.module.css";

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
    <form onSubmit={handleSubmit} className={styles.todoForm}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="タイトル"
        className={styles.todoInput}
      />
      <button type="submit">⊕タスクを追加</button>
    </form>
  );
};
