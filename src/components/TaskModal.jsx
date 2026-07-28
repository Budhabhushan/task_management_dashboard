import { useEffect, useRef } from "react";
import TaskForm from "./TaskForm";

export default function TaskModal({
  open,
  mode,
  initialValues,
  onSubmit,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      dialogRef.current?.focus();
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-md rounded-xl2 bg-white p-6 shadow-panel outline-none"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="task-modal-title"
            className="font-display text-lg font-semibold text-ink-900"
          >
            {mode === "edit" ? "Edit task" : "New task"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-ink-700/60 hover:bg-mist-100 hover:text-ink-900"
          >
            ✕
          </button>
        </div>
        <TaskForm
          initialValues={initialValues}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
