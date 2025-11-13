import React from "react";
import type Todos from "../types/maintype";

interface TodoItemsProps {
  todo: Todos;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}
const TodoItem = ({ todo, onToggle, onDelete }: TodoItemsProps) => {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5"
        />
        <span className={todo.completed ? "line-through text-gray-500" : ""}>
          {todo.text}
        </span>
      </div>

      <button className="bg-red-500 hover:text-red-700 p-1 border rounded" onClick={()=>onDelete(todo.id)}>delete</button>
    </div>
  );
};

export default TodoItem;
