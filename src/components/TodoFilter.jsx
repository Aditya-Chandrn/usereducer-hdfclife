export default function TodoFilter({ filter, dispatch }) {
  return (
    <div className="space-x-2 mb-6">
      <button
        onClick={() => dispatch({ type: "SET_FILTER", payload: "ALL" })}
        className={`px-3 py-1 rounded ${
          filter === "ALL"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        All
      </button>
      <button
        onClick={() => dispatch({ type: "SET_FILTER", payload: "COMPLETED" })}
        className={`px-3 py-1 rounded ${
          filter === "COMPLETED"
            ? "bg-green-600 text-white"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        Completed
      </button>
      <button
        onClick={() => dispatch({ type: "SET_FILTER", payload: "INCOMPLETE" })}
        className={`px-3 py-1 rounded ${
          filter === "INCOMPLETE"
            ? "bg-red-600 text-white"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        Incomplete
      </button>
    </div>
  );
}
