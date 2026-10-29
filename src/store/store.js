import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice";

import { loadTasks, saveTasks } from "../utils/localStorage";

const preloadedState = {
  tasks: {
    items: loadTasks(),
    filterStatus: "All",
    sortOrder: "asc",
  },
};

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
  preloadedState,
});

// Persist tasks to localStorage on every state change (debounced via microtask).
let saveScheduled = false;

store.subscribe(() => {
  if (saveScheduled) return;
  saveScheduled = true;
  queueMicrotask(() => {
    saveTasks(store.getState().tasks.items);
    saveScheduled = false;
  });
});
