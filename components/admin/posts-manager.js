"use client";

import { useActionState, useState } from "react";
import { deletePostAction, savePostAction } from "@/app/admin/(panel)/actions";

const initialState = { success: false, message: null };

const emptyPost = {
  id: "",
  slug: "",
  coverImageUrl: "/images/blog-articles.jpg",
  categoryEn: "Study Tips",
  categoryDe: "Lerntipps",
  status: "PUBLISHED",
  publishedAtInput: new Date().toISOString().slice(0, 10),
  titleEn: "",
  titleDe: "",
  excerptEn: "",
  excerptDe: "",
  bodyEn: "",
  bodyDe: "",
};

export function PostsManager({ rows }) {
  const [editing, setEditing] = useState(emptyPost);
  const [state, action, pending] = useActionState(savePostAction, initialState);

  return (
    <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
      <section className="rounded-[2rem] border border-black/6 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 border-b border-black/6 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f55b2a]">Blog Editor</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {editing.id ? `Edit: ${editing.titleEn}` : "Create Blog Post"}
            </h2>
          </div>
          {editing.id ? (
            <button
              type="button"
              onClick={() => setEditing(emptyPost)}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              + New Post
            </button>
          ) : null}
        </div>

        <form key={editing.id || "new"} action={action} className="mt-6 grid gap-4">
          <input type="hidden" name="id" value={editing.id} />

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Slug
              <input name="slug" defaultValue={editing.slug} required placeholder="german-articles-hacks" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Status
              <select name="status" defaultValue={editing.status} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white">
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="DRAFT">DRAFT</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Publish Date
              <input name="publishedAt" type="date" defaultValue={editing.publishedAtInput} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
            Cover Image URL
            <input name="coverImageUrl" defaultValue={editing.coverImageUrl ?? ""} placeholder="/images/blog-articles.jpg" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Category (EN)
              <input name="categoryEn" defaultValue={editing.categoryEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Category (DE)
              <input name="categoryDe" defaultValue={editing.categoryDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Title (EN)
              <input name="titleEn" defaultValue={editing.titleEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Title (DE)
              <input name="titleDe" defaultValue={editing.titleDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Excerpt (EN)
              <textarea name="excerptEn" rows={2} defaultValue={editing.excerptEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Excerpt (DE)
              <textarea name="excerptDe" rows={2} defaultValue={editing.excerptDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Body (EN)
              <textarea name="bodyEn" rows={5} defaultValue={editing.bodyEn} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700">
              Body (DE)
              <textarea name="bodyDe" rows={5} defaultValue={editing.bodyDe} required className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-[#f55b2a] focus:bg-white" />
            </label>
          </div>

          {state.message ? (
            <div className={`rounded-2xl px-4 py-3 text-sm font-semibold ${state.success ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
              {state.message}
            </div>
          ) : null}

          <button type="submit" disabled={pending} className="rounded-2xl bg-[#f55b2a] px-6 py-3 font-bold text-white transition hover:bg-[#df4b1d] disabled:opacity-60">
            {pending ? "Saving..." : editing.id ? "Update Post" : "Publish Post"}
          </button>
        </form>
      </section>

      <section className="space-y-4">
        {rows.map((post) => (
          <article key={post.id} className="rounded-[1.75rem] border border-black/6 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-brand-purple">{post.categoryEn}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${post.status === "PUBLISHED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                    {post.status}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{post.titleEn}</h3>
                <p className="mt-1 text-sm text-slate-500">/{post.slug} • {post.publishedAtInput || "Unscheduled"}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(post)}
                  className="rounded-xl bg-[#111827] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#f55b2a]"
                >
                  Edit
                </button>
                <form action={deletePostAction}>
                  <input type="hidden" name="id" value={post.id} />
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
