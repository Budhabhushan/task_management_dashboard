import { useSelector } from "react-redux";
import { selectAllTasks, selectSortOrder } from "../store/tasksSlice";
import TaskList from "../components/TaskList";
import TaskModal from "../components/TaskModal";
import useTaskModal from "../hooks/useTaskModal";

export default function CompletedTasks() {
  const allTasks = useSelector(selectAllTasks);
  const sortOrder = useSelector(selectSortOrder);
  const { modalState, openEditModal, closeModal, handleSubmit, handleDelete } =
    useTaskModal();

  const completedTasks = [...allTasks]
    .filter((t) => t.status === "Completed")
    .sort((a, b) => {
      const diff = new Date(a.dueDate) - new Date(b.dueDate);
      return sortOrder === "asc" ? diff : -diff;
    });

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl2 bg-white/70 p-4 ring-1 ring-mist-200">
        <h2 className="font-display text-lg font-semibold text-ink-900">
          Completed tasks
        </h2>
        <p className="mt-1 text-sm text-ink-700/70">
          {completedTasks.length} task{completedTasks.length === 1 ? "" : "s"}{" "}
          marked done.
        </p>
      </div>

      <TaskList
        tasks={completedTasks}
        onEdit={openEditModal}
        onDelete={handleDelete}
        emptyMessage="Tasks marked as Completed will show up here."
      />

      <TaskModal
        open={modalState.open}
        mode={modalState.mode}
        initialValues={modalState.task}
        onSubmit={handleSubmit}
        onClose={closeModal}
      />
    </div>
  );
}
