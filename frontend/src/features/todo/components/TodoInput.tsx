import { useState } from "react";

type TodoInputProps = {
  onAdd: (title: string, description?: string) => Promise<void>;
};

export const TodoInput = ({ onAdd }: TodoInputProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!title.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      await onAdd(title.trim(), description.trim() || undefined);
      setTitle("");
      setDescription("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full mb-8 p-4 bg-base/200/40 rounded-box border border-base-200 space-y-3"
    >
      <fieldset className="fieldset w-full">
        <legend className="fieldset-legend font-bold text-xs text-base-content/70">
          タイトル
        </legend>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="新しいタスクのタイトル..."
          className="input w-full input-sm"
          disabled={isSubmitting}
        />
      </fieldset>

      <fieldset className="fieldset w-full">
        <legend className="fieldset-legend font-bold text-xs text-base-content/70">
          説明 (任意)
        </legend>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="詳細なメモやURLなど..."
          className="textarea w-full text-sm"
          rows={2}
          disabled={isSubmitting}
        />
      </fieldset>

      <div className="flex justify-center pt-1">
        <button
          type="submit"
          className="btn btn-primary btn-sm px-6 shadow-sm"
          disabled={!title.trim() || isSubmitting}
        >
          {isSubmitting ? (
            <span className="loading loading-spinner loading-xs"></span>
          ) : (
            "追加"
          )}
        </button>
      </div>
    </form>
  );
};
