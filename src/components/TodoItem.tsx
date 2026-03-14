export const TodoItem = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg shadow-sm mb-3">
      <span className="text-slate-600 font-medium">Tarea de ejemplo</span>
      <button className="text-slate-400 hover:text-red-500 transition-colors">
        Eliminar
      </button>
    </div>
  );
};