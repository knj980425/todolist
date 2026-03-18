import React from "react";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li key={todo.id}>
      <p>{todo.title}</p>
      <p>{todo.createdAt}</p>
      <button onClick={() => onToggle(todo.id)}>
        {todo.completed ? "취소" : "완료"}
      </button>
      <button onClick={() => onDelete(todo.id)}>삭제</button>
    </li>
  );
};

export default TodoItem;
