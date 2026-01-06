import { useMemo } from "react";
import { TaskForm } from "./todo/components/TaskForm";
import "./App.css";
import { TaskList } from "./todo/components/TaskList";
import { useTasks } from "./todo/hooks";
import { newLocalStorageTaskRepository } from "./todo/lib/localStorage";

function App() {
  const repository = useMemo(() => newLocalStorageTaskRepository(), []);
  // const repository = useMemo(() => newFirebaseTaskRepository(), []);
  const { tasks, loading, addTask, updateTitle, completeTask, deleteTask } =
    useTasks(repository);

  if (loading) {
    return <div className="app-loading">Loading...</div>;
  }

  return (
    <div className="app-container">
      <h1>Todo App</h1>

      <TaskForm onSubmit={addTask} />

      <TaskList
        tasks={tasks}
        onUpdate={updateTitle}
        onComplete={completeTask}
        onDelete={deleteTask}
      />
    </div>
  );
}

export default App;
