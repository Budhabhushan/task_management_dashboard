import { useSelector } from "react-redux";
import { selectVisibleTasks } from "../store/tasksSlice";
import SummaryBar from "../components/SummaryBar";
import FilterSortBar from "../components/FilterSortBar";
import TaskList from "../components/TaskList";
import TaskModal from "../components/TaskModal";
import useTaskModal from "../hooks/useTaskModal";

export default function AllTasks() {
  const tasks = useSelector(selectVisibleTasks);
  const {
    modalState,
    openAddModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleDelete,
  } = useTaskModal();

  return (
    <div className="flex flex-col gap-6">
      <SummaryBar />

      <div className="flex flex-col gap-4 rounded-xl2 bg-white/70 p-4 ring-1 ring-mist-200 sm:flex-row sm:items-center sm:justify-between">
        <FilterSortBar />
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700 sm:self-auto"
        >
          <span aria-hidden="true">+</span> Add task
        </button>
      </div>

      <TaskList
        tasks={tasks}
        onEdit={openEditModal}
        onDelete={handleDelete}
        emptyMessage="Add a task or adjust your filters to see results."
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
