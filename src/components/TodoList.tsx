import type { Todo } from "../types/todo";

type TodoListProps = {
  todos: Todo[];
  deleteTodo: (id: string) => void;
};

export const TodoList = ({ todos, deleteTodo }: TodoListProps) => {
  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-all shadow-sm"
        >
          <span className="text-slate-700">{todo.title}</span>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="px-3 py-1 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
};