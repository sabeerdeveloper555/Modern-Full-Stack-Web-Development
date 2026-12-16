export default function TodoItem({
  todoElement,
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
    <li className="flex items-center gap-3 rounded-lg border border-gray-700 bg-gray-800 px-4 py-3">
      <input
        type="checkbox"
        checked={todoElement.completed}
        onChange={() => toggleTodo(todoElement.id)}
        className="h-4 w-4 cursor-pointer accent-green-500"
      />
      {editingId === todoElement.id ? (
        <input
          type="text"
          value={editInput}
          onChange={(e) => setEditInput(e.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-gray-600 bg-gray-900 px-3 py-2 text-white outline-none focus:border-gray-300"
        />
      ) : (
        <span
          className={`flex-1 text-gray-100 ${todoElement.completed ? "text-gray-500 line-through" : ""}`}
        >
          {todoElement.title}
        </span>
      )}
      {editingId === todoElement.id ? (
        <button
          className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-green-500 cursor-pointer"
          onClick={() => saveEdit(todoElement.id)}
        >
          Save
        </button>
      ) : (
        <button
          className="rounded-lg border border-gray-600 bg-gray-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-600 cursor-pointer"
          onClick={() => startEdit(todoElement)}
        >
          Edit
        </button>
      )}

      {deletingId === todoElement.id ? (
        <>
          <button
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-500 cursor-pointer"
            onClick={() => deleteTodos(todoElement.id)}
          >
            Confirm
          </button>
          <button
            className="rounded-lg border border-gray-600 bg-gray-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-600 cursor-pointer"
            onClick={() => setDeletingId(null)}
          >
            Cancel
          </button>
        </>
      ) : (
        <button
          className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-500 cursor-pointer"
          onClick={() => setDeletingId(todoElement.id)}
        >
          Delete
        </button>
      )}
    </li>
  );
}
