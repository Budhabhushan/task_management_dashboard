const STORAGE_KEY = "tasks_management";

const seedTasks = [
  // {
  //   id: "seed-1",
  //   title: "Design onboarding flow",
  //   description:
  //     "Sketch the first-run experience for new users, including empty states.",
  //   status: "In Progress",
  //   dueDate: "2026-08-02",
  //   createdAt: "2026-07-20T10:00:00.000Z",
  // },
  // {
  //   id: "seed-2",
  //   title: "Fix pagination bug",
  //   description: "Page 2 of the reports table drops the applied filters.",
  //   status: "Pending",
  //   dueDate: "2026-07-30",
  //   createdAt: "2026-07-22T10:00:00.000Z",
  // },
  // {
  //   id: "seed-3",
  //   title: "Ship release notes",
  //   description: "Summarize July changes for the changelog and email digest.",
  //   status: "Completed",
  //   dueDate: "2026-07-25",
  //   createdAt: "2026-07-18T10:00:00.000Z",
  // },
];

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedTasks;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedTasks;
    return parsed;
  } catch (err) {
    console.error("Failed to load tasks from localStorage", err);
    return seedTasks;
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Failed to save tasks to localStorage", err);
  }
}
