"use client";

import { useActionState, useState } from "react";
import { deleteTeacherAction, saveTeacherAction } from "@/app/admin/(panel)/actions";

const initialState = { success: false, message: null };

const emptyTeacher = {
  id: "",
  slug: "",
  imageUrl: "/images/teacher-sarah.jpg",
  flagCode: "AT",
  nationalityEn: "Austria",
  nationalityDe: "Oesterreich",
  status: "PUBLISHED",
  sortOrder: 0,
  nameEn: "",
  nameDe: "",
  titleEn: "",
  titleDe: "",
  bioEn: "",
  bioDe: "",
};

export function TeachersManager({ rows }) {
  const [editing, setEditing] = useState(emptyTeacher);
  const [state, action, pending] = useActionState(saveTeacherAction, initialState);

  return (
    <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
      <section className="rounded-[2rem] border border-black/6 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 border-b border-black/6 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f55b2a]">Teacher Editor</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {editing.id ? `Edit: ${editing.nameEn}` : "Add New Teacher"}
            </h2>
          </div>
          {editing.id ? (
            <button
              type="button"
              onClick={() => setEditing(emptyTeacher)}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              + New Teacher
            </button>
          ) : null}
        </div>

        <form key={editing.id || "new"} action={action} className="mt-6 grid gap-4">
          <input type="hidden" name="id" value={editing.id} />

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Slug
              <input name="slug" defaultValue={editing.slug} required placeholder="sarah-mueller" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Flag Code
              <input name="flagCode" defaultValue={editing.flagCode ?? "AT"} placeholder="AT" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Status
              <select name="status" defaultValue={editing.status} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white">
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="DRAFT">DRAFT</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Image URL
              <input name="imageUrl" defaultValue={editing.imageUrl ?? ""} placeholder="/images/teacher-sarah.jpg" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Sort Order
              <input name="sortOrder" type="number" defaultValue={editing.sortOrder} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Name (EN)
              <input name="nameEn" defaultValue={editing.nameEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Name (DE)
              <input name="nameDe" defaultValue={editing.nameDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Role / Title (EN)
              <input name="titleEn" defaultValue={editing.titleEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Role / Title (DE)
              <input name="titleDe" defaultValue={editing.titleDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Country (EN)
              <input name="nationalityEn" defaultValue={editing.nationalityEn ?? "Austria"} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Country (DE)
              <input name="nationalityDe" defaultValue={editing.nationalityDe ?? "Oesterreich"} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Bio (EN)
              <textarea name="bioEn" rows={3} defaultValue={editing.bioEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Bio (DE)
              <textarea name="bioDe" rows={3} defaultValue={editing.bioDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          {state.message ? (
            <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${state.success ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
              {state.message}
            </div>
          ) : null}

          <button type="submit" disabled={pending} className="rounded-2xl bg-[#f55b2a] px-6 py-3 font-bold text-white transition hover:bg-[#df4b1d] disabled:opacity-60">
            {pending ? "Saving..." : editing.id ? "Update Teacher" : "Add Teacher"}
          </button>
        </form>
      </section>

      <section className="space-y-4">
        {rows.map((teacher) => (
          <article key={teacher.id} className="rounded-[1.75rem] border border-black/6 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{teacher.flagCode || "AT"}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${teacher.status === "PUBLISHED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                    {teacher.status}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{teacher.nameEn}</h3>
                <p className="mt-1 text-sm text-slate-500">{teacher.titleEn} • /{teacher.slug}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(teacher)}
                  className="rounded-xl bg-[#111827] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#f55b2a]"
                >
                  Edit
                </button>
                <form action={deleteTeacherAction}>
                  <input type="hidden" name="id" value={teacher.id} />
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
