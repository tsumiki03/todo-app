import { TodoItem } from "./TodoItem";
import { useTodos } from "../hooks/useTodos";

export const TodoApp = () => {
  const { todos, isLoading, error, addTodo, updateTodo, toggleTodo, deleteTodo } = useTodos();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200/30 flex justify-center items-start pt-12 p-4">
      <div className="w-full max-w-xl card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body p-6">
          <h2 className="card-title text-2xl font-bold mb-6 justify-center">Todo app</h2>
          {error && (
            <div className="alert alert-error alert-soft mb-4 text-sm shadow-sm py-2">
              <span>{error}</span>
            </div>
          )}

          <div className="mb-6 p-4 bg-base-200/50 rounded-box text-center text-xs text-base-content/40 italic">
            ここに TodoInput (新規追加フォーム)
          </div>

          <div className="space-y-1">
            {todos.length === 0 ? (
              <div className="text-center py-8 text-base-content/40">
                タスクがまだ登録されていません
              </div>
            ) : (
              todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onUpdate={updateTodo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
