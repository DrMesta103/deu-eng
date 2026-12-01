"use client";

import { useActionState, useEffect, useState } from "react";
import { submitPlacementLead } from "@/app/[locale]/lead-actions";

const initialState = {
  success: false,
  message: null,
  fieldErrors: {},
  values: { name: "", email: "", phone: "", preferredLevel: "", message: "" },
};

export function PlacementTestForm({ locale, courses, shared }) {
  const defaultLevel = courses[0]?.level ?? "A1";
  const [state, action, pending] = useActionState(submitPlacementLead, initialState);
  const [formStartedAt, setFormStartedAt] = useState(() => String(Date.now()));
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    preferredLevel: defaultLevel,
    message: "",
  });

  useEffect(() => {
    if (state.success) {
      setFields({ name: "", email: "", phone: "", preferredLevel: defaultLevel, message: "" });
      setFormStartedAt(String(Date.now()));
    } else if (state.values) {
      setFields((prev) => ({
        ...prev,
        ...state.values,
        preferredLevel: state.values.preferredLevel || prev.preferredLevel || defaultLevel,
      }));
    }
  }, [state, defaultLevel]);

  const notSureLabel = locale === "de" ? "Noch unsicher / Anfaenger" : "Not sure yet / Beginner";

  return (
    <form
      action={action}
      aria-busy={pending}
      className="rounded-3xl bg-brand-light p-8 shadow-sm ring-1 ring-gray-100"
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="formStartedAt" value={formStartedAt} />

      {/* Honeypot field for bot protection */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
        <label htmlFor="placement-website">Website</label>
        <input id="placement-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-4">
        <div>
          <input
            name="name"
            required
            value={fields.name}
            onChange={(e) => setFields((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-brand-purple"
            placeholder={shared.nameLabel}
          />
          {state.fieldErrors?.name ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{state.fieldErrors.name}</p>
          ) : null}
        </div>

        <div>
          <input
            name="email"
            type="email"
            required
            value={fields.email}
            onChange={(e) => setFields((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-brand-purple"
            placeholder={shared.emailLabel}
          />
          {state.fieldErrors?.email ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{state.fieldErrors.email}</p>
          ) : null}
        </div>

        <div>
          <input
            name="phone"
            type="tel"
            value={fields.phone}
            onChange={(e) => setFields((prev) => ({ ...prev, phone: e.target.value }))}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-brand-purple"
            placeholder={shared.phoneLabel}
          />
        </div>

        <div>
          <select
            name="preferredLevel"
            value={fields.preferredLevel}
            onChange={(e) => setFields((prev) => ({ ...prev, preferredLevel: e.target.value }))}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-brand-purple"
          >
            {courses.map((course) => (
              <option key={course.slug} value={course.level}>
                {course.level} — {course.title}
              </option>
            ))}
            <option value="Unsure">{notSureLabel}</option>
          </select>
          {state.fieldErrors?.preferredLevel ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{state.fieldErrors.preferredLevel}</p>
          ) : null}
        </div>

        <div>
          <textarea
            name="message"
            value={fields.message}
            onChange={(e) => setFields((prev) => ({ ...prev, message: e.target.value }))}
            className="min-h-36 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-brand-purple"
            placeholder={shared.messageLabel}
          />
        </div>

        {state.message ? (
          <div
            className={`rounded-xl px-4 py-3 text-sm font-medium ${
              state.success
                ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                : "bg-rose-50 text-rose-800 ring-1 ring-rose-200"
            }`}
          >
            {state.message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-brand-purple px-5 py-3 font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (locale === "de" ? "Wird gesendet..." : "Sending...") : shared.requestPlacement}
        </button>
      </div>
    </form>
  );
}
