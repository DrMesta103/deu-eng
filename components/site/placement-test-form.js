"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitPlacementLead } from "@/app/[locale]/lead-actions";

const initialState = {
  success: false,
  message: null,
  fieldErrors: {},
};

export function PlacementTestForm({ locale, courses, shared }) {
  const [state, action, pending] = useActionState(submitPlacementLead, initialState);
  const formRef = useRef(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form
      ref={formRef}
      action={action}
      aria-busy={pending}
      className="rounded-3xl bg-brand-light p-8 shadow-sm ring-1 ring-gray-100"
    >
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-4">
        <div>
          <input
            name="name"
            required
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
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-brand-purple"
            placeholder={shared.phoneLabel}
          />
        </div>

        <div>
          <select
            name="preferredLevel"
            defaultValue={courses[0]?.level ?? "A1"}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-brand-purple"
          >
            {courses.map((course) => (
              <option key={course.slug} value={course.level}>
                {course.level} — {course.title}
              </option>
            ))}
          </select>
          {state.fieldErrors?.preferredLevel ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{state.fieldErrors.preferredLevel}</p>
          ) : null}
        </div>

        <div>
          <textarea
            name="message"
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
