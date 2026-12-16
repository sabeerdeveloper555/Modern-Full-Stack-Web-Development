import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./index.css"

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editInput, setEditInput] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const addTodo = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);

    setInput("");
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todoElement) => {
      if (todoElement.id === id) {
        return {
          ...todoElement,
          completed: !todoElement.completed,
        };
      }
      return todoElement;
    });

    setTodos(updatedTodos);
  };

  const startEdit = (todoElement) => {
    setEditingId(todoElement.id);
    setEditInput(todoElement.title);
  };

  const saveEdit = (id) => {
    if (!editInput.trim()) return;

    const savedTodos = todos.map((todoElement) => {
      if (todoElement.id === id) {
        return {
          ...todoElement,
          title: editInput.trim(),
        };
      }
      return todoElement;
    });

    setTodos(savedTodos);
    setEditingId(null);
    setEditInput("");
  };

  const deleteTodos = (id) => {
    const updatedTodos = todos.filter((todoElement) => todoElement.id !== id);

    setTodos(updatedTodos);
    setDeletingId(null);
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 px-4 py-6">
      <div className="w-full max-w-xl rounded-xl bg-gray-900 p-5 shadow-xl sm:p-6">
        <h1 className="mb-6 text-center text-3xl font-bold text-white">
          Todo App
        </h1>

        <TodoForm input={input} setInput={setInput} addTodo={addTodo} />
        <TodoList
          todos={todos}
          editingId={editingId}
          toggleTodo={toggleTodo}
          startEdit={startEdit}
          editInput={editInput}
          setEditInput={setEditInput}
          saveEdit={saveEdit}
          deleteTodos={deleteTodos}
          deletingId={deletingId}
          setDeletingId={setDeletingId}
        />
      </div>
    </div>
  );
}

export default App;
