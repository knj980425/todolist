import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, onToggle, onDelete }) => {
  const completedTodos = todos.filter((t) => t.completed);
  const activeTodos = todos.filter((t) => !t.completed);

  return (
    <div>
      <h2>할일목록</h2>
      <ul>
        {activeTodos.map((todo) => {
          return (
            <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />
          );
        })}
      </ul>
      <h2>완료목록</h2>
      <ul>
        {completedTodos.map((todo) => {
          return (
            <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />
          );
        })}
      </ul>
    </div>
  );
};

export default TodoList;
