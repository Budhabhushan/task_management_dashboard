import { NavLink, Route, Routes } from "react-router-dom";
import AllTasks from "./pages/AllTasks";
import CompletedTasks from "./pages/CompletedTasks";

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-slate-900 text-white"
      : "bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-100"
  }`;

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-display text-sm font-bold text-white">
              T
            </span>
            <div>
              <h1 className="font-display text-lg font-semibold leading-none text-slate-900">
                Task Management Testing
              </h1>
              <p className="text-xs text-slate-700/60">
                Task management dashboard Testing
              </p>
            </div>
          </div>

          <nav className="flex gap-1.5" aria-label="Primary">
            <NavLink to="/" end className={navLinkClass}>
              All Tasks
            </NavLink>
            <NavLink to="/completed" className={navLinkClass}>
              Completed
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Routes>
          <Route path="/" element={<AllTasks />} />
          <Route path="/completed" element={<CompletedTasks />} />
        </Routes>
      </main>
    </div>
  );
}
