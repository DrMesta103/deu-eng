"use client";

import { useActionState, useEffect, useState } from "react";
import { deleteCourseAction, saveCourseAction } from "@/app/admin/(panel)/actions";
import { ViewToggle } from "@/components/admin/view-toggle";

const initialState = { success: false, message: null };

const emptyCourse = {
  id: "",
  slug: "",
  level: "A1",
  price: "EUR 199",
  imageUrl: "",
  status: "PUBLISHED",
  sortOrder: 0,
  titleEn: "",
  titleDe: "",
  summaryEn: "",
  summaryDe: "",
  bodyEn: "",
  bodyDe: "",
};

function CourseModal({ editing, onClose }) {
  const [state, action, pending] = useActionState(saveCourseAction, initialState);

  useEffect(() => {
    if (state.success) {
      onClose();
    }
  }, [state.success, onClose]);

  if (!editing) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">Course Editor</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {editing.id ? `Edit: ${editing.titleEn}` : "Create New Course"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
        </div>

        <form key={editing.id || "new"} action={action} className="mt-5 grid gap-4">
          <input type="hidden" name="id" value={editing.id} />

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Slug
              <input name="slug" defaultValue={editing.slug} required placeholder="beginner-a1" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Level
              <input name="level" defaultValue={editing.level} required placeholder="A1" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Price
              <input name="price" defaultValue={editing.price} required placeholder="EUR 199" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Status
              <select name="status" defaultValue={editing.status} className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white">
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="DRAFT">DRAFT</option>
              </select>
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Sort Order
              <input name="sortOrder" type="number" defaultValue={editing.sortOrder} className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
          </div>

          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Image URL (optional)
            <input name="imageUrl" defaultValue={editing.imageUrl ?? ""} placeholder="/images/..." className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Title (EN)
              <input name="titleEn" defaultValue={editing.titleEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Title (DE)
              <input name="titleDe" defaultValue={editing.titleDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Summary (EN)
              <textarea name="summaryEn" rows={2} defaultValue={editing.summaryEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Summary (DE)
              <textarea name="summaryDe" rows={2} defaultValue={editing.summaryDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Description (EN)
              <textarea name="bodyEn" rows={4} defaultValue={editing.bodyEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Description (DE)
              <textarea name="bodyDe" rows={4} defaultValue={editing.bodyDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
          </div>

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
              {pending ? "Saving..." : editing.id ? "Update Course" : "Create Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function CoursesManager({ rows }) {
  const [view, setView] = useState("table");
  const [editing, setEditing] = useState(null);

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEditing(emptyCourse)}
            className="rounded-xl bg-brand-purple px-4 py-2 text-sm font-bold text-white transition hover:bg-purple-700"
          >
            + New Course
          </button>
          <span className="text-xs font-semibold text-slate-500">{rows.length} courses</span>
        </div>
        <ViewToggle view={view} onChange={setView} />
      </section>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-12 text-center text-sm text-slate-500">
          No courses created yet.
        </div>
      ) : view === "grid" ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((course) => (
            <article key={course.id} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-brand-purple">
                    {course.level}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${course.status === "PUBLISHED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                    {course.status}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{course.titleEn}</h3>
                <p className="text-xs font-medium text-slate-500">{course.titleDe}</p>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">{course.summaryEn}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-sm font-bold text-slate-900">{course.price}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(course)}
                    className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white hover:bg-brand-purple"
                  >
                    Edit
                  </button>
                  <form action={deleteCourseAction}>
                    <input type="hidden" name="id" value={course.id} />
                    <button type="submit" className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50">
                      Delete
                    </button>
                  </form>
                </div>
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
                  <th className="whitespace-nowrap px-4 py-3">Level</th>
                  <th className="whitespace-nowrap px-4 py-3">Title (EN / DE)</th>
                  <th className="whitespace-nowrap px-4 py-3">Slug</th>
                  <th className="whitespace-nowrap px-4 py-3">Price</th>
                  <th className="whitespace-nowrap px-4 py-3">Order</th>
                  <th className="whitespace-nowrap px-4 py-3">Status</th>
                  <th className="whitespace-nowrap px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-brand-purple">{course.level}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                      {course.titleEn} <span className="text-slate-400">/ {course.titleDe}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">/{course.slug}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{course.price}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{course.sortOrder}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${course.status === "PUBLISHED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditing(course)}
                          className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white hover:bg-brand-purple"
                        >
                          Edit
                        </button>
                        <form action={deleteCourseAction}>
                          <input type="hidden" name="id" value={course.id} />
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

      <CourseModal key={editing?.id ?? (editing ? "new" : "closed")} editing={editing} onClose={() => setEditing(null)} />
    </div>
  );
}
