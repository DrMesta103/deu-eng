"use client";

export function ViewToggle({ view, onChange }) {
  return (
    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
      <button
        type="button"
        onClick={() => onChange("table")}
        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
          view === "table"
            ? "bg-white text-brand-purple shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        Table
      </button>
      <button
        type="button"
        onClick={() => onChange("grid")}
        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
          view === "grid"
            ? "bg-white text-brand-purple shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        Grid
      </button>
    </div>
  );
}
