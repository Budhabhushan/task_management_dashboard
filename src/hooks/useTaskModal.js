import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask, updateTask, deleteTask } from "../store/tasksSlice";

export default function useTaskModal() {
  const dispatch = useDispatch();
  const [modalState, setModalState] = useState({
    open: false,
    mode: "add",
    task: null,
  });

  function openAddModal() {
    setModalState({ open: true, mode: "add", task: null });
  }

  function openEditModal(task) {
    setModalState({ open: true, mode: "edit", task });
  }

  function closeModal() {
    setModalState((prev) => ({ ...prev, open: false }));
  }

  function handleSubmit(values) {
    if (modalState.mode === "edit" && modalState.task) {
      dispatch(updateTask({ id: modalState.task.id, changes: values }));
    } else {
      dispatch(addTask(values));
    }
    closeModal();
  }

  function handleDelete(id) {
    dispatch(deleteTask(id));
  }

  return {
    modalState,
    openAddModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleDelete,
  };
}
