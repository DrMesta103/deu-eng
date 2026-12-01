"use client";

import { useActionState, useEffect, useState } from "react";
import { deleteFaqAction, saveFaqAction } from "@/app/admin/(panel)/actions";
import { ViewToggle } from "@/components/admin/view-toggle";

const initialState = { success: false, message: null };

const emptyFaq = {
  id: "",
  key: "",
  sortOrder: 0,
  questionEn: "",
  questionDe: "",
  answerEn: "",
  answerDe: "",
  active: true,
};

function FaqModal({ editing, onClose }) {
  const [state, action, pending] = useActionState(saveFaqAction, initialState);

  useEffect(() => {
    if (state.success) {
      onClose();
    }
  }, [state.success, onClose]);

  if (!editing) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">FAQ Editor</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {editing.id ? `Edit: ${editing.key}` : "Add FAQ Item"}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
            Close
          </button>
        </div>

        <form key={editing.id || "new"} action={action} className="mt-5 grid gap-4">
          <input type="hidden" name="id" value={editing.id} />

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Key
              <input name="key" defaultValue={editing.key} required placeholder="faq-visa" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Sort Order
              <input name="sortOrder" type="number" defaultValue={editing.sortOrder} className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Active
              <select name="active" defaultValue={editing.active ? "true" : "false"} className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white">
                <option value="true">Active</option>
                <option value="false">Hidden</option>
              </select>
            </label>
          </div>

          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Question (EN)
            <input name="questionEn" defaultValue={editing.questionEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>
          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Question (DE)
            <input name="questionDe" defaultValue={editing.questionDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>
          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Answer (EN)
            <textarea name="answerEn" rows={3} defaultValue={editing.answerEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>
          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Answer (DE)
            <textarea name="answerDe" rows={3} defaultValue={editing.answerDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>

          {state.message ? (
            <div className={`rounded-xl px-4 py-3 text-sm font-semibold ${state.success ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
              {state.message}
            </div>
          ) : null}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" disabled={pending} className="rounded-xl bg-brand-purple px-6 py-2.5 text-sm font-bold text-white transition hover:bg-purple-700 disabled:opacity-60">
              {pending ? "Saving..." : editing.id ? "Update FAQ" : "Add FAQ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function FaqsManager({ rows }) {
  const [view, setView] = useState("table");
  const [editing, setEditing] = useState(null);

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEditing(emptyFaq)}
            className="rounded-xl bg-brand-purple px-4 py-2 text-sm font-bold text-white transition hover:bg-purple-700"
          >
            + Add FAQ
          </button>
          <span className="text-xs font-semibold text-slate-500">{rows.length} items</span>
        </div>
        <ViewToggle view={view} onChange={setView} />
      </section>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-12 text-center text-sm text-slate-500">
          No FAQ items created yet.
        </div>
      ) : view === "grid" ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((faq) => (
            <article key={faq.id} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">{faq.key}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${faq.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                    {faq.active ? "Active" : "Hidden"}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{faq.questionEn}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{faq.answerEn}</p>
              </div>
              <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                <button type="button" onClick={() => setEditing(faq)} className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white hover:bg-brand-purple">
                  Edit
                </button>
                <form action={deleteFaqAction}>
                  <input type="hidden" name="id" value={faq.id} />
                  <button type="submit" className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50">
                    Delete
                  </button>
                </form>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.14em] text-slate-500">
                <tr>
                  <th className="whitespace-nowrap px-4 py-3">Key</th>
                  <th className="whitespace-nowrap px-4 py-3">Question (EN)</th>
                  <th className="whitespace-nowrap px-4 py-3">Order</th>
                  <th className="whitespace-nowrap px-4 py-3">Status</th>
                  <th className="whitespace-nowrap px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((faq) => (
                  <tr key={faq.id} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700">{faq.key}</td>
                    <td className="max-w-[340px] truncate whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{faq.questionEn}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{faq.sortOrder}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${faq.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {faq.active ? "Active" : "Hidden"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" onClick={() => setEditing(faq)} className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white hover:bg-brand-purple">
                          Edit
                        </button>
                        <form action={deleteFaqAction}>
                          <input type="hidden" name="id" value={faq.id} />
                          <button type="submit" className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50">
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <FaqModal key={editing?.id ?? (editing ? "new" : "closed")} editing={editing} onClose={() => setEditing(null)} />
    </div>
  );
}
