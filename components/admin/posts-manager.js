"use client";

import { useActionState, useEffect, useState } from "react";
import { deletePostAction, savePostAction } from "@/app/admin/(panel)/actions";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { ViewToggle } from "@/components/admin/view-toggle";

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

function PostModal({ editing, onClose }) {
  const [langTab, setLangTab] = useState("en");
  const [state, action, pending] = useActionState(savePostAction, initialState);

  useEffect(() => {
    if (state.success) {
      onClose();
    }
  }, [state.success, onClose]);

  if (!editing) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">Blog Editor</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              {editing.id ? `Edit: ${editing.titleEn}` : "Create Blog Post"}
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

        <form key={editing.id || "new"} action={action} className="mt-5 grid gap-5">
          <input type="hidden" name="id" value={editing.id} />

          <div className="grid gap-4 sm:grid-cols-4">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 sm:col-span-2">
              Slug
              <input name="slug" defaultValue={editing.slug} required placeholder="german-articles-hacks" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Status
              <select name="status" defaultValue={editing.status} className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white">
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="DRAFT">DRAFT</option>
              </select>
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Publish Date
              <input name="publishedAt" type="date" defaultValue={editing.publishedAtInput} className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
          </div>

          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Cover Image URL
            <input name="coverImageUrl" defaultValue={editing.coverImageUrl ?? ""} placeholder="/images/blog-articles.jpg" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>

          {/* Language Switcher for Rich Text Editor */}
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <button
              type="button"
              onClick={() => setLangTab("en")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                langTab === "en" ? "bg-brand-purple text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              English Content
            </button>
            <button
              type="button"
              onClick={() => setLangTab("de")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                langTab === "de" ? "bg-brand-purple text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              German Content (DE)
            </button>
          </div>

          {/* English Fields (kept mounted so form submission includes both languages) */}
          <div className={langTab === "en" ? "grid gap-4" : "hidden"}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Title (EN)
                <input name="titleEn" defaultValue={editing.titleEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
              </label>
              <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Category (EN)
                <input name="categoryEn" defaultValue={editing.categoryEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
              </label>
            </div>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Excerpt (EN)
              <textarea name="excerptEn" rows={2} defaultValue={editing.excerptEn} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <RichTextEditor name="bodyEn" label="Article Body (EN)" defaultValue={editing.bodyEn} required />
          </div>

          {/* German Fields */}
          <div className={langTab === "de" ? "grid gap-4" : "hidden"}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Title (DE)
                <input name="titleDe" defaultValue={editing.titleDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
              </label>
              <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Category (DE)
                <input name="categoryDe" defaultValue={editing.categoryDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
              </label>
            </div>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Excerpt (DE)
              <textarea name="excerptDe" rows={2} defaultValue={editing.excerptDe} required className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <RichTextEditor name="bodyDe" label="Article Body (DE)" defaultValue={editing.bodyDe} required />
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
              {pending ? "Saving..." : editing.id ? "Update Post" : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function PostsManager({ rows }) {
  const [view, setView] = useState("table");
  const [editing, setEditing] = useState(null);

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEditing(emptyPost)}
            className="rounded-xl bg-brand-purple px-4 py-2 text-sm font-bold text-white transition hover:bg-purple-700"
          >
            + New Post
          </button>
          <span className="text-xs font-semibold text-slate-500">{rows.length} posts</span>
        </div>
        <ViewToggle view={view} onChange={setView} />
      </section>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-12 text-center text-sm text-slate-500">
          No blog posts created yet.
        </div>
      ) : view === "grid" ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((post) => (
            <article key={post.id} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-brand-purple">
                    {post.categoryEn}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${post.status === "PUBLISHED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                    {post.status}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{post.titleEn}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{post.excerptEn}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-400">{post.publishedAtInput || "Unscheduled"}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(post)}
                    className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white hover:bg-brand-purple"
                  >
                    Edit
                  </button>
                  <form action={deletePostAction}>
                    <input type="hidden" name="id" value={post.id} />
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
                  <th className="whitespace-nowrap px-4 py-3">Title</th>
                  <th className="whitespace-nowrap px-4 py-3">Category</th>
                  <th className="whitespace-nowrap px-4 py-3">Slug</th>
                  <th className="whitespace-nowrap px-4 py-3">Published</th>
                  <th className="whitespace-nowrap px-4 py-3">Status</th>
                  <th className="whitespace-nowrap px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((post) => (
                  <tr key={post.id} className="hover:bg-slate-50/70">
                    <td className="max-w-[260px] truncate whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                      {post.titleEn}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-brand-purple">
                        {post.categoryEn}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">/{post.slug}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{post.publishedAtInput || "Unscheduled"}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${post.status === "PUBLISHED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditing(post)}
                          className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white hover:bg-brand-purple"
                        >
                          Edit
                        </button>
                        <form action={deletePostAction}>
                          <input type="hidden" name="id" value={post.id} />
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

      <PostModal key={editing?.id ?? (editing ? "new" : "closed")} editing={editing} onClose={() => setEditing(null)} />
    </div>
  );
}
