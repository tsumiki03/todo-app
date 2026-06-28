import { useState } from "react";
import type { Todo, TodoUpdateInput } from "../types/";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => Promise<void>;
  onUpdate: (id: number, fields: TodoUpdateInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export const TodoItem = ({
  todo,
  onUpdate,
  onToggle,
  onDelete,
}: TodoItemProps) => {
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description || "");

  return (
    <div className="flex items-start gap-3 w-full mb-3">
      <div className="pt-4 flex-none">
        <input
          type="checkbox"
          checked={todo.is_done}
          onChange={() => onToggle(todo.id)}
          className="checkbox checkbox-primary checkbox-md"
        />
      </div>

      <details className="collapse collapse-plus border border-base-300 bg-base-100 rounded-box shadow-sm flex-1">
        <summary className="collapse-title flex items-center pr-12">
          <input
            type="text"
            value={editTitle}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setEditTitle(e.target.value)}
            className={`input input-ghost w-full font-medium text-lg p-0 px-2 h-10 min-h-10 ${todo.is_done ? "line-through text-base-content/40" : "text-base-content"}`}
            placeholder="タスクのタイトル"
          />
        </summary>

        <div className="collapse-content space-y-4 border-t border-base-200 pt-4 bg-base-50/50">
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend font-semibold text-xs text-base-content/60">
              説明
            </legend>
            <textarea
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="textarea w-full text-sm"
              rows={2}
            />
          </fieldset>

          <div className="flex justify-end items-center pt-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                onDelete(todo.id);
              }}
              className="btn btn-soft btn-error btn-xs"
            >
              削除
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                onUpdate(todo.id, { title: editTitle, description: editDesc });
              }}
              className="btn btn-soft btn-primary btn-sm px-6"
            >
              保存
            </button>
          </div>
        </div>
      </details>
    </div>
  );
};
