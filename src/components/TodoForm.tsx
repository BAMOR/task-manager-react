import { useState } from "react";
import type { Todo } from "../types/todo";

type TodoFormProps = {
  addTodo: (title: string) => void;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  todos: Todo[];
};

export const TodoForm = ({ addTodo, editingId, setEditingId, todos }: TodoFormProps) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    addTodo(inputValue);
    setInputValue("");
  };

  return (
    <div className="mb-8">
      <form className="flex gap-2" onSubmit={handleSubmit}>
        <input
          className="flex-1 px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          placeholder={editingId ? "Edita tu tarea..." : "Nueva tarea..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          type="submit"
          className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 active:transform active:scale-95 transition-all"
        >
          {editingId ? "Actualizar" : "Agregar"}
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mt-4">
        {todos.map((todo) => (
          <button
            key={todo.id}
            type="button"
            onClick={() => {
              setInputValue(todo.title);
              setEditingId(todo.id);
            }}
            className="px-3 py-1.5 text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 rounded-full hover:bg-slate-200 transition-colors"
          >
            Editar "{todo.title}"
          </button>
        ))}
      </div>
    </div>
  );
};