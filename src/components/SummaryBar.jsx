import { useSelector } from "react-redux";
import { selectStatusCounts, selectAllTasks } from "../store/tasksSlice";

const STAT_CONFIG = [
  { key: "Pending", label: "Pending", dot: "bg-signal-slate" },
  { key: "In Progress", label: "In Progress", dot: "bg-signal-amber" },
  { key: "Completed", label: "Completed", dot: "bg-signal-emerald" },
];

export default function SummaryBar() {
  const counts = useSelector(selectStatusCounts);
  const total = useSelector(selectAllTasks).length;
  console.log("total", total);
  console.log("counts", counts);
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="rounded-xl2 bg-white p-4 shadow-card ring-1 ring-mist-200">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full bg-signal-blue"
            aria-hidden="true"
          />
          <p className="font-mono text-xs uppercase tracking-wider text-ink-700/60">
            Total
          </p>
        </div>
        <p className="mt-2 font-display text-3xl font-semibold text-ink-900">
          {total}
        </p>
      </div>
      {STAT_CONFIG.map(({ key, label, dot }) => (
        <div
          key={key}
          className="rounded-xl2 bg-white p-4 shadow-card ring-1 ring-mist-200"
        >
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${dot}`}
              aria-hidden="true"
            />
            <p className="font-mono text-xs uppercase tracking-wider text-ink-700/60">
              {label}
            </p>
          </div>
          <p className="mt-2 font-display text-3xl font-semibold text-ink-900">
            {counts[key]}
          </p>
        </div>
      ))}
    </div>
  );
}
