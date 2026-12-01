"use client";

import { useActionState, useState } from "react";
import { deleteFaqAction, saveFaqAction } from "@/app/admin/(panel)/actions";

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

export function FaqsManager({ rows }) {
  const [editing, setEditing] = useState(emptyFaq);
  const [state, action, pending] = useActionState(saveFaqAction, initialState);

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_1fr]">
      <section className="rounded-[2rem] border border-black/6 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 border-b border-black/6 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f55b2a]">FAQ Editor</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {editing.id ? `Edit: ${editing.key}` : "Add FAQ Item"}
            </h2>
          </div>
          {editing.id ? (
            <button
              type="button"
              onClick={() => setEditing(emptyFaq)}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              + New FAQ
            </button>
          ) : null}
        </div>

        <form key={editing.id || "new"} action={action} className="mt-6 grid gap-4">
          <input type="hidden" name="id" value={editing.id} />

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Key
              <input name="key" defaultValue={editing.key} required placeholder="faq-visa" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Sort Order
              <input name="sortOrder" type="number" defaultValue={editing.sortOrder} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Active
              <select name="active" defaultValue={editing.active ? "true" : "false"} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white">
                <option value="true">Active</option>
                <option value="false">Hidden</option>
              </select>
            </label>
          </div>

          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Question (EN)
            <input name="questionEn" defaultValue={editing.questionEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Question (DE)
            <input name="questionDe" defaultValue={editing.questionDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Answer (EN)
            <textarea name="answerEn" rows={3} defaultValue={editing.answerEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Answer (DE)
            <textarea name="answerDe" rows={3} defaultValue={editing.answerDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
          </label>

          {state.message ? (
            <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${state.success ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
              {state.message}
            </div>
          ) : null}

          <button type="submit" disabled={pending} className="rounded-2xl bg-[#f55b2a] px-6 py-3 font-bold text-white transition hover:bg-[#df4b1d] disabled:opacity-60">
            {pending ? "Saving..." : editing.id ? "Update FAQ" : "Add FAQ"}
          </button>
        </form>
      </section>

      <section className="space-y-4">
        {rows.map((faq) => (
          <article key={faq.id} className="rounded-[1.75rem] border border-black/6 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-lg">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{faq.key}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${faq.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                    {faq.active ? "Active" : "Hidden"}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{faq.questionEn}</h3>
                <p className="mt-1 text-sm text-slate-500">{faq.questionDe}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(faq)}
                  className="rounded-xl bg-[#111827] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#f55b2a]"
                >
                  Edit
                </button>
                <form action={deleteFaqAction}>
                  <input type="hidden" name="id" value={faq.id} />
                  <button type="submit" className="rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50">
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
