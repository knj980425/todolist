import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  return (
    <>
      <h1>Todo List</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const newTodos = [
            ...todos,
            {
              id: Date.now(),
              title,
              completed: false,
              createdAt: new Date().toISOString(),
            },
          ];
          setTodos(newTodos);
          setTitle("");
        }}
      >
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <button type="submit">추가</button>
      </form>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.id}>
              <p>{todo.title}</p>
              <p>{todo.createdAt}</p>
              <button
                onClick={() =>
                  setTodos((prev) =>
                    prev.map((p) => {
                      return p.id === todo.id
                        ? { ...p, completed: !p.completed }
                        : p;
                    }),
                  )
                }
              >
                완료
              </button>
              <button
                onClick={() =>
                  setTodos((prev) =>
                    prev.filter((p) => {
                      return p.id !== todo.id;
                    }),
                  )
                }
              >
                삭제
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default App;
