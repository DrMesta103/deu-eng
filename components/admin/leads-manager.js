"use client";

import { useActionState, useState } from "react";
import { deleteLeadAction, updateLeadStatusAction } from "@/app/admin/(panel)/actions";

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

function LeadDetailModal({ lead, onClose }) {
  const [state, action, pending] = useActionState(updateLeadStatusAction, initialState);

  if (!lead) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-black/6 pb-4">
          <div>
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                lead.type === "PLACEMENT" ? "bg-purple-100 text-brand-purple" : "bg-amber-100 text-amber-800"
              }`}
            >
              {lead.type}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{lead.name}</h2>
            <p className="text-sm text-slate-500">{lead.createdAtFormatted} • {lead.locale?.toUpperCase()}</p>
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
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{lead.email}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Phone</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{lead.phone || "—"}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3.5 sm:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Level / Topic</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{lead.preferredLevel || "—"}</p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Message</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">{lead.message || "—"}</p>
        </div>

        <form action={action} className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/6 pt-4">
          <input type="hidden" name="id" value={lead.id} />
          <div className="flex items-center gap-2">
            <label htmlFor="modal-lead-status" className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Status:
            </label>
            <select
              id="modal-lead-status"
              name="status"
              defaultValue={lead.status}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-[#f55b2a]"
            >
              <option value="NEW">NEW</option>
              <option value="REVIEWED">REVIEWED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
            <button
              type="submit"
              disabled={pending}
              className="rounded-xl bg-[#111827] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#f55b2a] disabled:opacity-60"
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

export function LeadsManager({ data }) {
  const [selectedLead, setSelectedLead] = useState(null);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-[1.5rem] bg-[#111827] p-5 text-white shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">Total Leads</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.total}</p>
        </article>
        <article className="rounded-[1.5rem] bg-[#f55b2a] p-5 text-white shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">New Leads</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.newCount}</p>
        </article>
        <article className="rounded-[1.5rem] bg-white p-5 text-slate-900 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.contactCount}</p>
        </article>
        <article className="rounded-[1.5rem] bg-[#eee4d6] p-5 text-slate-900 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">Placement</p>
          <p className="mt-2 text-3xl font-extrabold">{data.summary.placementCount}</p>
        </article>
      </section>

      <section className="rounded-[1.75rem] border border-black/6 bg-white p-4 shadow-sm">
        <form className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
          <input
            type="text"
            name="search"
            defaultValue={data.filters.search}
            placeholder="Search name, email, phone, or message"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#f55b2a] focus:bg-white"
          />
          <select
            name="type"
            defaultValue={data.filters.type}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#f55b2a] focus:bg-white"
          >
            <option value="all">All types</option>
            <option value="CONTACT">Contact</option>
            <option value="PLACEMENT">Placement</option>
          </select>
          <select
            name="status"
            defaultValue={data.filters.status}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-[#f55b2a] focus:bg-white"
          >
            <option value="all">All statuses</option>
            <option value="NEW">New</option>
            <option value="REVIEWED">Reviewed</option>
            <option value="CLOSED">Closed</option>
          </select>
          <button
            type="submit"
            className="rounded-xl bg-[#f55b2a] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#df4b1d]"
          >
            Filter
          </button>
        </form>
      </section>

      <section className="overflow-hidden rounded-[1.75rem] border border-black/6 bg-white shadow-sm">
        <div className="overflow-x-auto">
          {data.rows.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500">No leads found matching your filters.</div>
          ) : (
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.16em] text-slate-500">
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
              <tbody className="divide-y divide-black/6">
                {data.rows.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{lead.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">{lead.email}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          lead.type === "PLACEMENT"
                            ? "bg-purple-100 text-brand-purple"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {lead.type}
                      </span>
                    </td>
                    <td className="max-w-[180px] truncate whitespace-nowrap px-4 py-3 text-slate-600">
                      {lead.preferredLevel || "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">{lead.createdAtFormatted}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedLead(lead)}
                          className="rounded-lg bg-[#111827] px-3 py-1 text-xs font-bold text-white transition hover:bg-[#f55b2a]"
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
          )}
        </div>
      </section>

      <LeadDetailModal key={selectedLead?.id ?? "closed"} lead={selectedLead} onClose={() => setSelectedLead(null)} />
    </div>
  );
}
