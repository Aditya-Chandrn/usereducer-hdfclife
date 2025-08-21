import { useReducer, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";

// Initial State
const initialState = {
  todos: [],
  filter: "ALL",
};

// Reducer Function
function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      if (!action.payload.trim()) return state;
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), text: action.payload, completed: false },
        ],
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = useState("");

  // Filtered todos
  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === "COMPLETED") return todo.completed;
    if (state.filter === "INCOMPLETE") return !todo.completed;
    return true;
  });

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Todo List</h1>

      <TodoInput input={input} setInput={setInput} dispatch={dispatch} />

      <TodoFilter filter={state.filter} dispatch={dispatch} />

      <TodoList todos={filteredTodos} dispatch={dispatch} />
    </div>
  );
}
