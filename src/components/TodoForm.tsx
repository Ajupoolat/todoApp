import React, { useState, type FormEvent } from "react";
import type Todos from "../types/maintype";

interface TodoFormProps {
  onAdd: (todo: Todos) => void;
}
const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [text, setText] = useState<string>("");
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd({ id: Date.now(), text, completed: false });
    setText("");
  };
  return (
    <form className="flex gap-2 mb-4" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="add tasks.."
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setText(e.target.value);
        }}
        className="flex-1 p-2 border rounded"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        add tasks
      </button>
    </form>
  );
};

export default TodoForm;
