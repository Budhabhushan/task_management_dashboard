import { createSlice, nanoid } from "@reduxjs/toolkit";

export const STATUSES = ["Pending", "In Progress", "Completed"];

const initialState = {
  items: [],
  filterStatus: "All", // 'All' | 'Pending' | 'In Progress' | 'Completed'
  sortOrder: "asc", // 'asc' | 'desc' by dueDate
};

const tasksSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        console.log({ state, action });
        state.items.push(action.payload);
      },
      prepare({ title, description, status, dueDate }) {
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            description: description?.trim() ?? "",
            status: status || "Pending",
            dueDate,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    updateTask(state, action) {
      const { id, changes } = action.payload;
      const task = state.items.find((t) => t.id === id);
      if (task) {
        Object.assign(task, changes);
      }
    },
    deleteTask(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    setFilterStatus(state, action) {
      state.filterStatus = action.payload;
    },
    toggleSortOrder(state) {
      state.sortOrder = state.sortOrder === "asc" ? "desc" : "asc";
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  setFilterStatus,
  toggleSortOrder,
} = tasksSlice.actions;

// Selectors
export const selectAllTasks = (state) => state.tasks.items;
export const selectFilterStatus = (state) => state.tasks.filterStatus;
export const selectSortOrder = (state) => state.tasks.sortOrder;

export const selectStatusCounts = (state) => {
  const counts = { Pending: 0, "In Progress": 0, Completed: 0 };
  state.tasks.items?.forEach((t) => {
    if (counts[t.status] !== undefined) counts[t.status] += 1;
  });
  return counts;
};

export const selectVisibleTasks = (state) => {
  const { items, filterStatus, sortOrder } = state.tasks;
  let visible =
    filterStatus === "All"
      ? items
      : items.filter((t) => t.status === filterStatus);
  visible = [...visible].sort((a, b) => {
    const diff = new Date(a.dueDate) - new Date(b.dueDate);
    return sortOrder === "asc" ? diff : -diff;
  });
  return visible;
};

export default tasksSlice.reducer;
