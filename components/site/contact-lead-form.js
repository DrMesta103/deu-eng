"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContactLead } from "@/app/[locale]/lead-actions";

const initialState = {
  success: false,
  message: null,
  fieldErrors: {},
};

export function ContactLeadForm({ locale, shared, copy, submitLabel }) {
  const [state, action, pending] = useActionState(submitContactLead, initialState);
  const formRef = useRef(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={action} aria-busy={pending} className="mt-8 grid gap-4">
      <input type="hidden" name="locale" value={locale} />

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <input
            name="name"
            required
            className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-brand-purple focus:bg-white"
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
            className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-brand-purple focus:bg-white"
            placeholder={shared.emailLabel}
          />
          {state.fieldErrors?.email ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{state.fieldErrors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <input
            name="phone"
            type="tel"
            className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-brand-purple focus:bg-white"
            placeholder={shared.phoneLabel}
          />
        </div>
        <div>
          <select
            name="topic"
            defaultValue=""
            className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-brand-purple focus:bg-white"
          >
            <option value="">{copy.goalLabel}</option>
            {copy.goals.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <textarea
          name="message"
          rows={6}
          required
          className="min-h-36 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-brand-purple focus:bg-white"
          placeholder={shared.messageLabel}
        />
        {state.fieldErrors?.message ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{state.fieldErrors.message}</p>
        ) : null}
      </div>

      {state.message ? (
        <div
          className={`rounded-2xl px-4 py-3 text-sm font-medium ${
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
        className="inline-flex w-full justify-center rounded-full bg-brand-purple px-8 py-4 font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
      >
        {pending ? (locale === "de" ? "Wird gesendet..." : "Sending...") : (submitLabel || copy.submit)}
      </button>
    </form>
  );
}
