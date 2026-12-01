"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import {
  createStaffUserAction,
  toggleUserActiveAction,
  updateStaffRoleAction,
} from "@/app/admin/(panel)/actions";
import { ViewToggle } from "@/components/admin/view-toggle";

const createInitialState = { success: false, message: null };

function MetricCard({ label, value, tone }) {
  const tones = {
    purple: "border-brand-purple/20 bg-brand-purple text-white",
    dark: "border-slate-200/80 bg-brand-dark text-white",
    sand: "border-amber-200/70 bg-amber-50 text-slate-900",
    white: "border-slate-200/80 bg-white text-slate-900",
  };

  return (
    <article className={`rounded-2xl border p-5 shadow-xs ${tones[tone]}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">{label}</p>
      <p className="mt-2 text-3xl font-extrabold tracking-tight">{value}</p>
    </article>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-100 text-emerald-700",
    Inactive: "bg-slate-200 text-slate-700",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${styles[status] ?? "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}

function CreateStaffModal({ open, onClose }) {
  const [state, action, pending] = useActionState(createStaffUserAction, createInitialState);

  useEffect(() => {
    if (state.success) {
      onClose();
    }
  }, [state.success, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-purple">Team Access</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">Create Staff Member</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
            Close
          </button>
        </div>

        <form action={action} className="mt-5 grid gap-4">
          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Full Name
            <input name="name" required placeholder="Full name" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>
          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Email
            <input name="email" type="email" required placeholder="staff@engel-akademie.at" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Password
              <input name="password" type="password" minLength={8} required placeholder="Min 8 characters" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white" />
            </label>
            <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Role
              <select name="role" defaultValue="EDITOR" className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-brand-purple focus:bg-white">
                <option value="EDITOR">EDITOR</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </label>
          </div>

          {state.message ? (
            <p className={`rounded-xl px-4 py-3 text-sm font-semibold ${state.success ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              {state.message}
            </p>
          ) : null}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" disabled={pending} className="rounded-xl bg-brand-purple px-6 py-2.5 text-sm font-bold text-white transition hover:bg-purple-700 disabled:opacity-60">
              {pending ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function UsersSection({ data, currentUserId }) {
  const isStudents = data.tab === "students";
  const [view, setView] = useState("table");
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Admin Users" value={data.overview.totalAdmins} tone="dark" />
        <MetricCard label="Student Users" value={data.overview.totalStudents} tone="purple" />
        <MetricCard label="Active Students" value={data.overview.activeStudents} tone="white" />
        <MetricCard label="Inactive Students" value={data.overview.inactiveStudents} tone="sand" />
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/users/admins"
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${!isStudents ? "bg-brand-purple text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              Admins & Editors
            </Link>
            <Link
              href="/admin/users/students"
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${isStudents ? "bg-brand-purple text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              Students
            </Link>
            {!isStudents ? (
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="rounded-xl bg-brand-dark px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-purple"
              >
                + Add Staff
              </button>
            ) : null}
          </div>

          <ViewToggle view={view} onChange={setView} />
        </div>

        <form className="grid gap-3 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <input
            type="text"
            name="search"
            defaultValue={data.filters.search}
            placeholder={isStudents ? "Search name, email, or phone" : "Search name or email"}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-brand-purple focus:bg-white"
          />
          <select
            name="status"
            defaultValue={data.filters.status}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-brand-purple focus:bg-white"
          >
            <option value="all">All statuses</option>
            <option value="active">Active only</option>
            <option value="inactive">Inactive only</option>
          </select>
          <select
            name="sort"
            defaultValue={data.filters.sort}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-brand-purple focus:bg-white"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name_asc">Name A-Z</option>
            <option value="name_desc">Name Z-A</option>
            <option value="recent_login">Recent login</option>
            {isStudents ? <option value="locale_asc">Locale A-Z</option> : null}
          </select>
          {isStudents ? (
            <select
              name="locale"
              defaultValue={data.filters.locale}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-brand-purple focus:bg-white"
            >
              <option value="all">All locales</option>
              <option value="en">English</option>
              <option value="de">Deutsch</option>
            </select>
          ) : (
            <div className="hidden lg:block" />
          )}
          <button type="submit" className="rounded-xl bg-brand-purple px-5 py-2 text-sm font-bold text-white transition hover:bg-purple-700">
            Apply
          </button>
        </form>
      </section>

      {!data.rows.length ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-12 text-center text-sm text-slate-500">
          {data.meta.emptyMessage}
        </div>
      ) : view === "grid" ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.rows.map((user) => {
            const isSelf = user.id === currentUserId;
            return (
              <article key={user.id} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-brand-purple">
                      {isStudents ? user.locale : user.role}
                    </span>
                    <StatusBadge status={user.status} />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {user.name} {isSelf ? <span className="text-xs text-brand-purple">(You)</span> : null}
                  </h3>
                  <p className="text-sm text-slate-600">{user.email}</p>
                  {isStudents ? <p className="mt-1 text-xs text-slate-500">{user.phone}</p> : null}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-400">{user.lastSeen}</span>
                  {isSelf ? (
                    <span className="text-xs font-semibold text-slate-400">Protected</span>
                  ) : (
                    <form action={toggleUserActiveAction}>
                      <input type="hidden" name="id" value={user.id} />
                      <input type="hidden" name="nextActive" value={user.isActive ? "false" : "true"} />
                      <button
                        type="submit"
                        className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                          user.isActive
                            ? "border border-rose-200 text-rose-700 hover:bg-rose-50"
                            : "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        }`}
                      >
                        {user.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </form>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.14em] text-slate-500">
                <tr>
                  <th className="whitespace-nowrap px-4 py-3">Name</th>
                  <th className="whitespace-nowrap px-4 py-3">Email</th>
                  {isStudents ? <th className="whitespace-nowrap px-4 py-3">Locale</th> : <th className="whitespace-nowrap px-4 py-3">Role</th>}
                  {isStudents ? <th className="whitespace-nowrap px-4 py-3">Phone</th> : null}
                  <th className="whitespace-nowrap px-4 py-3">Status</th>
                  <th className="whitespace-nowrap px-4 py-3">Last Seen</th>
                  <th className="whitespace-nowrap px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.rows.map((user) => {
                  const isSelf = user.id === currentUserId;
                  return (
                    <tr key={user.id} className="hover:bg-slate-50/70">
                      <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                        {user.name} {isSelf ? <span className="ml-1 text-xs font-semibold text-brand-purple">(You)</span> : null}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-600">{user.email}</td>
                      {isStudents ? (
                        <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700">{user.locale}</td>
                      ) : (
                        <td className="whitespace-nowrap px-4 py-3">
                          {isSelf ? (
                            <span className="font-semibold text-slate-800">{user.role}</span>
                          ) : (
                            <form action={updateStaffRoleAction} className="inline-flex items-center gap-1.5">
                              <input type="hidden" name="id" value={user.id} />
                              <select name="role" defaultValue={user.role} className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-bold">
                                <option value="ADMIN">ADMIN</option>
                                <option value="EDITOR">EDITOR</option>
                              </select>
                              <button type="submit" className="rounded-lg bg-brand-dark px-2.5 py-1 text-xs font-bold text-white hover:bg-brand-purple">
                                Set
                              </button>
                            </form>
                          )}
                        </td>
                      )}
                      {isStudents ? <td className="whitespace-nowrap px-4 py-3 text-slate-600">{user.phone}</td> : null}
                      <td className="whitespace-nowrap px-4 py-3"><StatusBadge status={user.status} /></td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-500">{user.lastSeen}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        {isSelf ? (
                          <span className="text-xs text-slate-400">Protected</span>
                        ) : (
                          <form action={toggleUserActiveAction}>
                            <input type="hidden" name="id" value={user.id} />
                            <input type="hidden" name="nextActive" value={user.isActive ? "false" : "true"} />
                            <button
                              type="submit"
                              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                                user.isActive
                                  ? "border border-rose-200 text-rose-700 hover:bg-rose-50"
                                  : "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                              }`}
                            >
                              {user.isActive ? "Deactivate" : "Activate"}
                            </button>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <CreateStaffModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
}
