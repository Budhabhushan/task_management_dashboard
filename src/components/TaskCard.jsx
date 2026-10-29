const STATUS_STYLES = {
  Pending: { rail: "bg-signal-slate", chip: "bg-mist-100 text-ink-700" },
  "In Progress": {
    rail: "bg-signal-amber",
    chip: "bg-amber-50 text-amber-700",
  },
  Completed: {
    rail: "bg-signal-emerald",
    chip: "bg-emerald-50 text-emerald-700",
  },
};

function formatDueDate(dueDate) {
  if (!dueDate) return "—";
  const date = new Date(`${dueDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dueDate;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isOverdue(dueDate, status) {
  if (status === "Completed") return false;
  const date = new Date(`${dueDate}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

export default function TaskCard({ task, onEdit, onDelete }) {
  const style = STATUS_STYLES[task.status] ?? STATUS_STYLES.Pending;
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className="group relative flex overflow-hidden rounded-xl2 bg-white shadow-card ring-1 ring-mist-200 transition hover:-translate-y-0.5 hover:shadow-panel">
      <span className={`w-1.5 shrink-0 ${style.rail}`} aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-semibold leading-snug text-ink-900">
            {task.title}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wide ${style.chip}`}
          >
            {task.status}
          </span>
        </div>

        {task.description && (
          <p className="line-clamp-2 text-sm text-ink-700/80">
            {task.description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span
              className={
                overdue ? "font-medium text-rose-700" : "text-slate-600"
              }
            >
              Due {formatDueDate(task.dueDate)}
            </span>
            {overdue && (
              <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-rose-700">
                Overdue
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-900 transition hover:bg-slate-200"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
