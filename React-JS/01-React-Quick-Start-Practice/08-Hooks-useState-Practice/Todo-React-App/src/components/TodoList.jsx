import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  toggleTodo,
  editingId,
  startEdit,
  saveEdit,
  editInput,
  setEditInput,
  deleteTodos,
  deletingId,
  setDeletingId,
}) {
  return (
    <ul className="mt-6 space-y-3">
      {todos.length === 0 && (
        <li className="py-6 text-center text-sm text-gray-400">
          No todos yet. Add your first todo!
        </li>
      )}
      {todos.map((todoElement) => {
        return (
          <TodoItem
            key={todoElement.id}
            todoElement={todoElement}
            toggleTodo={toggleTodo}
            editingId={editingId}
            startEdit={startEdit}
            saveEdit={saveEdit}
            editInput={editInput}
            setEditInput={setEditInput}
            deleteTodos={deleteTodos}
            deletingId={deletingId}
            setDeletingId={setDeletingId}
          />
        );
      })}
    </ul>
  );
}
