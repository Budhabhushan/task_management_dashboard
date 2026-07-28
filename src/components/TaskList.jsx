import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onEdit, onDelete, emptyMessage }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl2 border border-dashed border-mist-200 bg-white/60 p-10 text-center">
        <p className="font-display text-sm font-medium text-ink-900">
          Nothing here yet
        </p>
        <p className="mt-1 text-sm text-ink-700/70">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
