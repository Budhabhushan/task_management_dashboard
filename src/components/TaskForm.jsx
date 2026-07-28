import { useState } from "react";
import { STATUSES } from "../store/tasksSlice";

const emptyForm = {
  title: "",
  description: "",
  status: "Pending",
  dueDate: "",
};

export default function TaskForm({ initialValues, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialValues ?? emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  function validate() {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = "Title is required.";
    else if (form.title.trim().length > 80)
      nextErrors.title = "Keep it under 80 characters.";

    if (!form.dueDate) nextErrors.dueDate = "Due date is required.";

    if (form.description && form.description.length > 500) {
      nextErrors.description = "Keep it under 500 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div>
        <label
          htmlFor="title"
          className="mb-1.5 block text-sm font-medium text-ink-900"
        >
          Title <span className="text-signal-rose">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={form.title}
          onChange={handleChange("title")}
          placeholder="e.g. Prepare sprint demo"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
          className={`w-full rounded-lg border px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-signal-violet focus:ring-2 focus:ring-signal-violet/20 ${
            errors.title ? "border-signal-rose" : "border-mist-200"
          }`}
        />
        {errors.title && (
          <p
            id="title-error"
            className="mt-1 text-xs font-medium text-signal-rose"
          >
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-medium text-ink-900"
        >
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          value={form.description}
          onChange={handleChange("description")}
          placeholder="Add extra context (optional)"
          className={`w-full resize-none rounded-lg border px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-signal-violet focus:ring-2 focus:ring-signal-violet/20 ${
            errors.description ? "border-signal-rose" : "border-mist-200"
          }`}
        />
        {errors.description && (
          <p className="mt-1 text-xs font-medium text-signal-rose">
            {errors.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="status"
            className="mb-1.5 block text-sm font-medium text-ink-900"
          >
            Status
          </label>
          <select
            id="status"
            value={form.status}
            onChange={handleChange("status")}
            className="w-full rounded-lg border border-mist-200 px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-signal-violet focus:ring-2 focus:ring-signal-violet/20"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="dueDate"
            className="mb-1.5 block text-sm font-medium text-ink-900"
          >
            Due date <span className="text-signal-rose">*</span>
          </label>
          <input
            id="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange("dueDate")}
            aria-invalid={Boolean(errors.dueDate)}
            aria-describedby={errors.dueDate ? "dueDate-error" : undefined}
            className={`w-full rounded-lg border px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-signal-violet focus:ring-2 focus:ring-signal-violet/20 ${
              errors.dueDate ? "border-signal-rose" : "border-mist-200"
            }`}
          />
          {errors.dueDate && (
            <p
              id="dueDate-error"
              className="mt-1 text-xs font-medium text-signal-rose"
            >
              {errors.dueDate}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-300"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          {initialValues ? "Save changes" : "Add task"}
        </button>
      </div>
    </form>
  );
}
