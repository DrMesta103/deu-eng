"use client";

import { useActionState, useState } from "react";
import { deleteLeadAction, updateLeadStatusAction } from "@/app/admin/(panel)/actions";
import { ViewToggle } from "@/components/admin/view-toggle";

const initialState = { success: false, message: null };

function StatusBadge({ status }) {
  const styles = {
    NEW: "bg-amber-100 text-amber-800",
    REVIEWED: "bg-blue-100 text-blue-800",
    CLOSED: "bg-emerald-100 text-emerald-700",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${styles[status] ?? "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}

function TypeBadge({ type }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
        type === "PLACEMENT" ? "bg-purple-100 text-brand-purple" : "bg-amber-100 text-amber-800"
      }`}
    >
      {type}
    </span>
  );
}

function LeadDetailModal({ lead, onClose }) {
  const [state, action, pending] = useActionState(updateLeadStatusAction, initialState);

  if (!lead) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <TypeBadge type={lead.type} />
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{lead.name}</h2>
            <p className="text-xs font-medium text-slate-500">
              {lead.createdAtFormatted} • {lead.locale?.toUpperCase()}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Email</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{lead.email}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Phone</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{lead.phone || "—"}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3.5 sm:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Level / Topic</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{lead.preferredLevel || "—"}</p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-slate-50 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Message</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">{lead.message || "—"}</p>
        </div>

        <form action={action} className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <input type="hidden" name="id" value={lead.id} />
          <div className="flex items-center gap-2">
            <label htmlFor="modal-lead-status" className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Status:
            </label>
            <select
              id="modal-lead-status"
              name="status"
              defaultValue={lead.status}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-brand-purple"
            >
              <option value="NEW">NEW</option>
              <option value="REVIEWED">REVIEWED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
            <button
              type="submit"
              disabled={pending}
              className="rounded-xl bg-brand-purple px-4 py-2 text-xs font-bold text-white transition hover:bg-purple-700 disabled:opacity-60"
            >
              {pending ? "Saving..." : "Save Status"}
            </button>
          </div>

          {state.message ? <span className="text-xs font-semibold text-emerald-700">{state.message}</span> : null}
        </form>
      </div>
    </div>
  );
}

const standardLevelOptions = ["A1", "A2", "B1", "B2", "C1", "C2", "Unsure"];

export function LeadsManager({ data }) {
  const [view, setView] = useState("table");
  const [selectedLead, setSelectedLead] = useState(null);

  const combinedLevelOptions = Array.from(
    new Set([...standardLevelOptions, ...(data.levelOptions ?? [])])
  );

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-slate-200/80 bg-brand-dark p-5 text-white shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Total Leads</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.total}</p>
        </article>
        <article className="rounded-2xl border border-brand-purple/20 bg-brand-purple p-5 text-white shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">New Leads</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.newCount}</p>
        </article>
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 text-slate-900 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Contact</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.contactCount}</p>
        </article>
        <article className="rounded-2xl border border-amber-200/70 bg-amber-50 p-5 text-slate-900 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800/70">Placement</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.placementCount}</p>
        </article>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <form className="grid flex-1 gap-3 md:grid-cols-[2fr_1fr_1fr_1.2fr_auto]">
          <input
            type="text"
            name="search"
            defaultValue={data.filters.search}
            placeholder="Search name, email, phone, or message"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-brand-purple focus:bg-white"
          />
          <select
            name="type"
            defaultValue={data.filters.type}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-brand-purple focus:bg-white"
          >
            <option value="all">All types</option>
            <option value="CONTACT">Contact</option>
            <option value="PLACEMENT">Placement</option>
          </select>
          <select
            name="status"
            defaultValue={data.filters.status}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-brand-purple focus:bg-white"
          >
            <option value="all">All statuses</option>
            <option value="NEW">New</option>
            <option value="REVIEWED">Reviewed</option>
            <option value="CLOSED">Closed</option>
          </select>
          <select
            name="level"
            defaultValue={data.filters.level ?? "all"}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-brand-purple focus:bg-white"
          >
            <option value="all">All levels & topics</option>
            {combinedLevelOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-xl bg-brand-purple px-5 py-2 text-sm font-bold text-white transition hover:bg-purple-700"
          >
            Filter
          </button>
        </form>

        <ViewToggle view={view} onChange={setView} />
      </section>

      {data.rows.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-12 text-center text-sm text-slate-500">
          No leads found matching your filters.
        </div>
      ) : view === "grid" ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.rows.map((lead) => (
            <article key={lead.id} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <TypeBadge type={lead.type} />
                  <StatusBadge status={lead.status} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{lead.name}</h3>
                <p className="text-xs text-slate-500">{lead.email}</p>
                {lead.preferredLevel ? (
                  <p className="mt-2 text-xs font-semibold text-brand-purple">{lead.preferredLevel}</p>
                ) : null}
                <p className="mt-3 line-clamp-2 text-sm text-slate-600">{lead.message || "—"}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-400">{lead.createdAtFormatted}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedLead(lead)}
                    className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white transition hover:bg-brand-purple"
                  >
                    View
                  </button>
                  <form action={deleteLeadAction}>
                    <input type="hidden" name="id" value={lead.id} />
                    <button
                      type="submit"
                      className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-bold text-rose-700 transition hover:bg-rose-50"
                    >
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
                  <th className="whitespace-nowrap px-4 py-3">Name</th>
                  <th className="whitespace-nowrap px-4 py-3">Email</th>
                  <th className="whitespace-nowrap px-4 py-3">Type</th>
                  <th className="whitespace-nowrap px-4 py-3">Level / Topic</th>
                  <th className="whitespace-nowrap px-4 py-3">Status</th>
                  <th className="whitespace-nowrap px-4 py-3">Date</th>
                  <th className="whitespace-nowrap px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.rows.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{lead.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">{lead.email}</td>
                    <td className="whitespace-nowrap px-4 py-3"><TypeBadge type={lead.type} /></td>
                    <td className="max-w-[180px] truncate whitespace-nowrap px-4 py-3 text-slate-600">
                      {lead.preferredLevel || "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3"><StatusBadge status={lead.status} /></td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{lead.createdAtFormatted}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedLead(lead)}
                          className="rounded-lg bg-brand-dark px-3 py-1 text-xs font-bold text-white transition hover:bg-brand-purple"
                        >
                          View
                        </button>
                        <form action={deleteLeadAction}>
                          <input type="hidden" name="id" value={lead.id} />
                          <button
                            type="submit"
                            className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-bold text-rose-700 transition hover:bg-rose-50"
                          >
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

      <LeadDetailModal key={selectedLead?.id ?? "closed"} lead={selectedLead} onClose={() => setSelectedLead(null)} />
    </div>
  );
}
