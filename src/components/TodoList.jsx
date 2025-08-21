import TodoItem from "./TodoItem";

export default function TodoList({ todos, dispatch }) {
  return (
    <ul className="w-full max-w-md space-y-2">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
      ))}
    </ul>
  );
}
