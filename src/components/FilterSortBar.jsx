import { useDispatch, useSelector } from "react-redux";
import {
  selectFilterStatus,
  selectSortOrder,
  setFilterStatus,
  toggleSortOrder,
  STATUSES,
} from "../store/tasksSlice";

const FILTERS = ["All", ...STATUSES];

export default function FilterSortBar() {
  const dispatch = useDispatch();
  const filterStatus = useSelector(selectFilterStatus);
  const sortOrder = useSelector(selectSortOrder);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        className="flex flex-wrap gap-1.5"
        role="group"
        aria-label="Filter tasks by status"
      >
        {FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => dispatch(setFilterStatus(status))}
            aria-pressed={filterStatus === status}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              filterStatus === status
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => dispatch(toggleSortOrder())}
        className="flex items-center gap-1.5 self-start rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 sm:self-auto"
      >
        Sort by due date
        <span aria-hidden="true">{sortOrder === "asc" ? "↑" : "↓"}</span>
      </button>
    </div>
  );
}
