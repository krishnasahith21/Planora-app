import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AppUiContext } from "./useAppUi";

function ActionDialog({ dialog, onClose }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());
    dialog.onSubmit?.(values);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        key={dialog.id}
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl bg-white p-6 text-slate-900 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="dialog-title" className="text-xl font-bold">
              {dialog.title}
            </h2>
            {dialog.description && (
              <p className="mt-1 text-sm text-slate-500">{dialog.description}</p>
            )}
          </div>
          <button
            type="button"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {(dialog.fields || []).map((field) => (
            <label key={field.name} className="block text-sm font-medium">
              {field.label}
              {field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  required={field.required !== false}
                  defaultValue={field.value || ""}
                  placeholder={field.placeholder}
                  rows={field.rows || 3}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-normal outline-none focus:border-violet-500"
                />
              ) : field.type === "select" ? (
                <select
                  name={field.name}
                  required={field.required !== false}
                  defaultValue={field.value || ""}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-normal outline-none focus:border-violet-500"
                >
                  {(field.options || []).map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={field.name}
                  type={field.type || "text"}
                  required={field.required !== false}
                  defaultValue={field.value || ""}
                  placeholder={field.placeholder}
                  min={field.min}
                  step={field.step}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-normal outline-none focus:border-violet-500"
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          {dialog.cancelLabel && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
            >
              {dialog.cancelLabel}
            </button>
          )}
          <button
            type="submit"
            className="rounded-xl bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800"
          >
            {dialog.submitLabel || "Done"}
          </button>
        </div>
      </form>
    </div>
  );
}

export function AppUiProvider({
  children,
  navigateTo,
  plannerPrompt,
  setPlannerPrompt,
  catalogSearch,
  setCatalogSearch,
}) {
  const [dialog, setDialog] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const value = {
    navigateTo,
    plannerPrompt,
    setPlannerPrompt,
    catalogSearch,
    setCatalogSearch,
    notify: setToast,
    openDialog: (details) => setDialog({ ...details, id: Date.now() }),
  };

  return (
    <AppUiContext.Provider value={value}>
      {children}
      {dialog && (
        <ActionDialog dialog={dialog} onClose={() => setDialog(null)} />
      )}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[80] max-w-sm rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </AppUiContext.Provider>
  );
}

