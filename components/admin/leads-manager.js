"use client";

import { useActionState } from "react";
import { deleteLeadAction, updateLeadStatusAction } from "@/app/admin/(panel)/actions";

const initialState = { success: false, message: null };

function StatusSelect({ lead }) {
  const [state, action, pending] = useActionState(updateLeadStatusAction, initialState);

  return (
    <form action={action} className="flex items-center gap-2">
      <input type="hidden" name="id" value={lead.id} />
      <select
        name="status"
        defaultValue={lead.status}
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-[#f55b2a]"
      >
        <option value="NEW">NEW</option>
        <option value="REVIEWED">REVIEWED</option>
        <option value="CLOSED">CLOSED</option>
      </select>
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-[#111827] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#f55b2a] disabled:opacity-60"
      >
        {pending ? "..." : "Save"}
      </button>
      {state.message ? <span className="text-xs text-emerald-700">{state.message}</span> : null}
    </form>
  );
}

export function LeadsManager({ data }) {
  return (
    <div className="space-y-8">
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-[1.75rem] bg-[#111827] p-6 text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">Total Leads</p>
          <p className="mt-4 text-4xl font-extrabold">{data.summary.total}</p>
        </article>
        <article className="rounded-[1.75rem] bg-[#f55b2a] p-6 text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">New Leads</p>
          <p className="mt-4 text-4xl font-extrabold">{data.summary.newCount}</p>
        </article>
        <article className="rounded-[1.75rem] bg-white p-6 text-slate-900 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contact Requests</p>
          <p className="mt-4 text-4xl font-extrabold">{data.summary.contactCount}</p>
        </article>
        <article className="rounded-[1.75rem] bg-[#eee4d6] p-6 text-slate-900 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">Placement Requests</p>
          <p className="mt-4 text-4xl font-extrabold">{data.summary.placementCount}</p>
        </article>
      </section>

      <section className="rounded-[2rem] border border-black/6 bg-white p-6 shadow-sm">
        <form className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
          <input
            type="text"
            name="search"
            defaultValue={data.filters.search}
            placeholder="Search by name, email, phone, or message"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#f55b2a] focus:bg-white"
          />
          <select
            name="type"
            defaultValue={data.filters.type}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#f55b2a] focus:bg-white"
          >
            <option value="all">All types</option>
            <option value="CONTACT">Contact</option>
            <option value="PLACEMENT">Placement</option>
          </select>
          <select
            name="status"
            defaultValue={data.filters.status}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-[#f55b2a] focus:bg-white"
          >
            <option value="all">All statuses</option>
            <option value="NEW">New</option>
            <option value="REVIEWED">Reviewed</option>
            <option value="CLOSED">Closed</option>
          </select>
          <button
            type="submit"
            className="rounded-2xl bg-[#f55b2a] px-6 py-3 font-bold text-white transition hover:bg-[#df4b1d]"
          >
            Filter
          </button>
        </form>
      </section>

      <section className="overflow-hidden rounded-[2rem] border border-black/6 bg-white shadow-sm">
        <div className="overflow-x-auto">
          {data.rows.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-slate-500">No leads found matching your filters.</div>
          ) : (
            <table className="min-w-full text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.18em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Lead</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Level / Topic</th>
                  <th className="px-6 py-4">Message</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6">
                {data.rows.map((lead) => (
                  <tr key={lead.id} className="align-top hover:bg-slate-50/70">
                    <td className="px-6 py-5">
                      <div className="font-bold text-slate-900">{lead.name}</div>
                      <div className="mt-1 text-sm text-slate-600">{lead.email}</div>
                      {lead.phone ? <div className="mt-1 text-xs text-slate-500">{lead.phone}</div> : null}
                      <div className="mt-1 text-xs font-semibold uppercase text-slate-400">{lead.locale}</div>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                          lead.type === "PLACEMENT"
                            ? "bg-purple-100 text-brand-purple"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {lead.type}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                      {lead.preferredLevel || "—"}
                    </td>
                    <td className="max-w-xs px-6 py-5 text-sm text-slate-600">
                      <p className="line-clamp-3">{lead.message || "—"}</p>
                    </td>
                    <td className="px-6 py-5">
                      <StatusSelect lead={lead} />
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-500">{lead.createdAtFormatted}</td>
                    <td className="px-6 py-5">
                      <form action={deleteLeadAction}>
                        <input type="hidden" name="id" value={lead.id} />
                        <button
                          type="submit"
                          className="rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-50"
                        >
                          Delete
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
