import { useState } from "react";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  const onAdd = (title) => {
    if (!title.trim()) return;
    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const onToggle = (id) => {
    setTodos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, completed: !p.completed } : p)),
    );
  };
  const onDelete = (id) => {
    setTodos((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <>
      <h1>Todo List</h1>
      <TodoForm onAdd={onAdd} />
      <TodoList todos={todos} onToggle={onToggle} onDelete={onDelete} />
    </>
  );
}

export default App;
