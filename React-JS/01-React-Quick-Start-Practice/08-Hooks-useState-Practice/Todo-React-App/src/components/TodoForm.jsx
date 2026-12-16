function TodoForm({ input, setInput, addTodo }) {
  return (
    <form onSubmit={addTodo} className="flex gap-3">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your todo..."
        className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-gray-400"
      />
      <button
        type="submit"
        className="rounded-lg bg-white px-5 py-3 font-medium text-gray-900 transition hover:bg-gray-200 cursor-pointer"
      >
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;
