export default function TodoItem({ todo, dispatch }) {
  return (
    <li className="flex justify-between items-center bg-white p-3 rounded shadow">
      <span
        onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
        className={`cursor-pointer ${
          todo.completed ? "line-through text-gray-500" : "text-black"
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
        className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Delete
      </button>
    </li>
  );
}
