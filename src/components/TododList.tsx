import React from "react";
import type Todos from "../types/maintype";
import TodoItem from "./TodoItem";

interface TododListProps {
  todo: Todos[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}
const TododList = ({ todo, onToggle, onDelete }: TododListProps) => {
  return (
    <div className="space-y-2">
     {todo.map((todoItems)=>(
        <TodoItem
        key={todoItems.id}
        todo={todoItems}
        onDelete={onDelete}
        onToggle={onToggle}
        />
     ))}
    </div>
  );
};

export default TododList;
