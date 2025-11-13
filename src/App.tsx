import { useState } from "react";
import type Todos from "./types/maintype";
import TodoForm from "./components/TodoForm";
import TododList from "./components/TododList";

function App() {
  const [todos, settodos] = useState<Todos[]>([]);

  const addTodo = (todo: Todos) => {
    settodos([...todos, todo]);
  };
  const toToggle = (id: number) => {
    settodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const clearTasks:()=>void = () => {
    if (todos.length === 0) {
      alert("the todolist is empty");
      return;
    }

    const checkingNotCompleted: boolean = todos.every(
      (to) => to.completed === false
    );

    if (checkingNotCompleted) {
      alert("there is no completed task");
      return;
    }

    settodos(todos.filter((todo)=>todo.completed===false))
    alert('the completed task removed')
  };

  const toDetele = (id: number) => {
    settodos(todos.filter((to) => to.id !== id));
  };
  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-gray-200">
      <button
        className="bg-yellow-500 hover:bg-yellow-700 border shadow rounded p-2 font-bold text-amber-50"
        onClick={clearTasks}
        type="button"
      >
        clear done task
      </button>
      <h1 className="text-2xl font-bold mb-4 text-center">Todo App</h1>
      <TodoForm onAdd={addTodo} />
      {todos.length === 0 ? (
        <p>no tasks yet!</p>
      ) : (
        <TododList todo={todos} onDelete={toDetele} onToggle={toToggle} />
      )}
    </div>
  );
}

export default App;
