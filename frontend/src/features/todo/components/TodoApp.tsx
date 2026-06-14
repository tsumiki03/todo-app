import type { Todo } from "../types"
import { TodoItem } from "./TodoItem";

export const TodoApp = () => {
  const todos: Todo[] = [
    {
      id: 1,
      title: "Learn MSW",
      description: "Read the docs",
      is_done: false,
      created_at: "2026-01-01T00:00:00Z",
    },
    {
      id: 2,
      title: "UIの見た目の実装",
      description: "アコーディオンの基本的な動作をできるようにする",
      is_done: true,
      created_at: "2026-01-02T00:00:00Z",
    },
  ];


  return (
    <div className="min-h-screen bg-base-200/30 flex justify-center items-start pt-12 p-4">
      <div className="w-full max-w-xl card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body p-6">
          <h2 className="card-title text-2xl font-bold mb-6 justify-center">Todo app</h2>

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
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
