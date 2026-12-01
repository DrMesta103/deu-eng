import Link from "next/link";
import { ContactLeadForm } from "@/components/site/contact-lead-form";

function getContactPageCopy(locale) {
  if (locale === "de") {
    return {
      badge: "Kontakt und Beratung",
      intro:
        "Frage nach Kursen, Einstufung, Pruefungsvorbereitung oder dem besten Start fuer dein Deutschziel.",
      panelTitle: "Direkter Kontakt",
      panelText: "Wenn du lieber direkt schreibst oder anrufst, findest du hier die schnellsten Kontaktwege zur Akademie.",
      availabilityTitle: "Erreichbarkeit",
      availability: [
        { label: "Mo - Fr", value: "08:30 - 18:00" },
        { label: "Sa", value: "09:00 - 13:00" },
      ],
      highlights: [
        "Antwort meist innerhalb eines Werktags",
        "Beratung auf Deutsch oder Englisch",
        "Online- und Vor-Ort-Kurse",
      ],
      formTitle: "Schreib uns kurz",
      formText: "Sende uns deine Anfrage direkt an unser Team in Wien.",
      goalLabel: "Anliegen",
      submit: "Nachricht senden",
      goals: ["Intensivkurs", "Abendkurs", "Pruefungsvorbereitung", "Privatunterricht"],
      ctaTitle: "Noch nicht sicher, welcher Kurs zu dir passt?",
      ctaText: "Starte mit dem Einstufungstest oder sieh dir zuerst die Kursstufen an.",
      ctaPrimary: "Einstufungstest",
      ctaSecondary: "Kurse ansehen",
    };
  }

  return {
    badge: "Contact and guidance",
    intro:
      "Ask about courses, placement, exam preparation, or the best starting point for your German goals.",
    panelTitle: "Direct contact",
    panelText: "If you prefer to email or call directly, here are the fastest ways to reach the academy.",
    availabilityTitle: "Availability",
    availability: [
      { label: "Mon - Fri", value: "08:30 - 18:00" },
      { label: "Sat", value: "09:00 - 13:00" },
    ],
    highlights: [
      "Usually answered within one business day",
      "Guidance available in German or English",
      "Online and in-person course formats",
    ],
    formTitle: "Send us a quick message",
    formText: "Send your inquiry directly to our admissions team.",
    goalLabel: "Topic",
    submit: "Send message",
    goals: ["Intensive course", "Evening course", "Exam preparation", "Private lessons"],
    ctaTitle: "Not sure which course fits you yet?",
    ctaText: "Start with the placement test or explore the course levels first.",
    ctaPrimary: "Placement test",
    ctaSecondary: "View courses",
  };
}

function renderAdminBlock(block, { locale, shared, copy }) {
  if (block.type === "hero") {
    return (
      <section key={block.id} className="blob-bg overflow-hidden pb-14 lg:pb-20">
        <div className="site-container">
          <div className="mx-auto max-w-3xl py-8 text-center section-reveal md:py-12">
            {block.badge ? (
              <div className="mb-5 inline-block rounded-full bg-brand-yellow px-4 py-1 font-bold text-brand-dark">
                {block.badge}
              </div>
            ) : null}
            <h1 className="text-4xl font-extrabold leading-tight text-brand-dark md:text-5xl">
              {block.title || shared.contactTitle}
            </h1>
            {block.subtitle ? (
              <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">{block.subtitle}</p>
            ) : null}
            {block.highlight ? (
              <p className="mt-4 inline-flex rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand-purple shadow-sm">
                {block.highlight}
              </p>
            ) : null}
            {Array.isArray(block.stats) && block.stats.length ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {block.stats.map((stat) => (
                  <div key={stat.id ?? stat.label} className="rounded-2xl bg-white/90 p-4 shadow-sm ring-1 ring-black/5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{stat.label}</p>
                    <p className="mt-1 text-xl font-extrabold text-brand-dark">{stat.value}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (block.type === "details") {
    return (
      <section key={block.id} className="bg-white py-10">
        <div className="site-container">
          <div className="rounded-3xl bg-gray-50 p-8">
            {block.eyebrow ? (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple">{block.eyebrow}</p>
            ) : null}
            <h2 className="mt-2 text-3xl font-bold text-brand-dark">{block.title}</h2>
            {block.subtitle ? <p className="mt-3 leading-8 text-gray-600">{block.subtitle}</p> : null}

            {Array.isArray(block.items) && block.items.length ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {block.items.map((item) => (
                  <div key={item.id ?? item.label} className="rounded-2xl bg-white p-5 shadow-sm">
                    <p className="text-sm font-semibold text-gray-500">{item.label}</p>
                    <p className="mt-2 text-lg font-bold text-brand-dark">{item.value}</p>
                  </div>
                ))}
              </div>
            ) : null}

            {block.asideTitle || block.asideBody ? (
              <div className="mt-8 rounded-2xl bg-brand-dark p-6 text-white">
                {block.asideTitle ? (
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-yellow">{block.asideTitle}</p>
                ) : null}
                {block.asideBody ? <p className="mt-3 text-sm leading-7 text-gray-200">{block.asideBody}</p> : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (block.type === "form") {
    return (
      <section key={block.id} className="bg-white py-10">
        <div className="site-container">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
            {block.eyebrow ? (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple">{block.eyebrow}</p>
            ) : null}
            <h2 className="mt-2 text-3xl font-bold text-brand-dark">{block.title || copy.formTitle}</h2>
            {block.subtitle ? (
              <p className="mt-4 max-w-2xl leading-8 text-gray-600">{block.subtitle}</p>
            ) : null}
            <ContactLeadForm locale={locale} shared={shared} copy={copy} submitLabel={block.submitLabel} />
          </div>
        </div>
      </section>
    );
  }

  if (block.type === "faq") {
    return (
      <section key={block.id} className="bg-brand-light py-12">
        <div className="site-container">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
            {block.eyebrow ? (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple">{block.eyebrow}</p>
            ) : null}
            <h2 className="mt-2 text-3xl font-bold text-brand-dark">{block.title}</h2>
            {block.subtitle ? <p className="mt-3 text-gray-600">{block.subtitle}</p> : null}
            {Array.isArray(block.items) && block.items.length ? (
              <div className="mt-8 grid gap-4">
                {block.items.map((item) => (
                  <div key={item.id ?? item.question} className="rounded-2xl bg-gray-50 p-5">
                    <h3 className="font-bold text-brand-dark">{item.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-gray-600">{item.answer}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (block.type === "map") {
    return (
      <section key={block.id} className="bg-white py-10">
        <div className="site-container">
          <div className="rounded-3xl bg-brand-dark p-8 text-white">
            {block.eyebrow ? (
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">{block.eyebrow}</p>
            ) : null}
            <h2 className="mt-2 text-3xl font-bold">{block.title}</h2>
            {block.subtitle ? <p className="mt-3 text-gray-300">{block.subtitle}</p> : null}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {block.address ? (
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-wider text-brand-yellow">{block.mapLabel || "Address"}</p>
                  <p className="mt-2 font-semibold">{block.address}</p>
                </div>
              ) : null}
              {block.directions ? (
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-wider text-brand-yellow">Transit</p>
                  <p className="mt-2 font-semibold">{block.directions}</p>
                </div>
              ) : null}
              {block.note ? (
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-wider text-brand-yellow">Note</p>
                  <p className="mt-2 text-sm text-gray-200">{block.note}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}

export function ContactPageView({ locale, contact, shared, blocks }) {
  const copy = getContactPageCopy(locale);

  if (Array.isArray(blocks) && blocks.length > 0) {
    return (
      <>
        {blocks.map((block) => renderAdminBlock(block, { locale, shared, copy }))}
        <section className="bg-brand-light py-16">
          <div className="site-container">
            <div className="rounded-3xl bg-brand-purple px-8 py-10 text-center text-white section-reveal">
              <h2 className="text-3xl font-extrabold md:text-4xl">{copy.ctaTitle}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-purple-100">{copy.ctaText}</p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link href={`/${locale}/placement-test`} className="rounded-full bg-brand-yellow px-8 py-4 font-bold text-brand-dark transition hover:bg-white">
                  {copy.ctaPrimary}
                </Link>
                <Link href={`/${locale}/courses`} className="rounded-full border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-brand-purple">
                  {copy.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="blob-bg overflow-hidden pb-14 lg:pb-20">
        <div className="site-container">
          <div className="mx-auto max-w-3xl py-8 text-center section-reveal md:py-12">
            <div className="mb-5 inline-block rounded-full bg-brand-yellow px-4 py-1 font-bold text-brand-dark">
              {copy.badge}
            </div>
            <h1 className="text-4xl font-extrabold leading-tight text-brand-dark md:text-5xl">{shared.contactTitle}</h1>
            <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">{copy.intro}</p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-16">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-gray-50 p-8">
              <h2 className="text-3xl font-bold text-brand-dark">{copy.panelTitle}</h2>
              <p className="mt-4 leading-8 text-gray-600">{copy.panelText}</p>

              <div className="mt-8 grid gap-4">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold text-gray-500">Location</p>
                  <p className="mt-2 text-lg font-bold text-brand-dark">{contact.location}</p>
                </div>
                <a href={`tel:${contact.phone}`} className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md">
                  <p className="text-sm font-semibold text-gray-500">Phone</p>
                  <p className="mt-2 text-lg font-bold text-brand-dark">{contact.phone}</p>
                </a>
                <a href={`mailto:${contact.email}`} className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md">
                  <p className="text-sm font-semibold text-gray-500">Email</p>
                  <p className="mt-2 text-lg font-bold text-brand-dark">{contact.email}</p>
                </a>
              </div>

              <div className="mt-8 rounded-2xl bg-brand-dark p-6 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-yellow">{copy.availabilityTitle}</p>
                <div className="mt-4 space-y-3">
                  {copy.availability.map((item) => (
                    <div key={item.label} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                      <span className="text-sm text-gray-300">{item.label}</span>
                      <span className="text-sm font-bold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
              <h2 className="text-3xl font-bold text-brand-dark">{copy.formTitle}</h2>
              <p className="mt-4 max-w-2xl leading-8 text-gray-600">{copy.formText}</p>

              <ContactLeadForm locale={locale} shared={shared} copy={copy} />

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {copy.highlights.map((item) => (
                  <div key={item} className="rounded-2xl bg-brand-light p-4 text-sm font-medium text-gray-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-light py-16">
        <div className="site-container">
          <div className="rounded-3xl bg-brand-purple px-8 py-10 text-center text-white section-reveal">
            <h2 className="text-3xl font-extrabold md:text-4xl">{copy.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-purple-100">{copy.ctaText}</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href={`/${locale}/placement-test`} className="rounded-full bg-brand-yellow px-8 py-4 font-bold text-brand-dark transition hover:bg-white">
                {copy.ctaPrimary}
              </Link>
              <Link href={`/${locale}/courses`} className="rounded-full border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-brand-purple">
                {copy.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
