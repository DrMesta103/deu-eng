"use server";

import crypto from "node:crypto";
import { z } from "zod";
import { query } from "@/lib/db";
import { checkLeadAntiSpam } from "@/lib/rate-limit";

function getMessages(locale) {
  if (locale === "de") {
    return {
      nameError: "Bitte gib deinen Namen ein (mindestens 2 Zeichen).",
      emailError: "Bitte gib eine gueltige E-Mail-Adresse ein.",
      levelError: "Bitte waehle ein Sprachniveau aus.",
      messageError: "Bitte gib eine Nachricht mit mindestens 5 Zeichen ein.",
      contactSuccess: "Vielen Dank! Deine Nachricht wurde erfolgreich gesendet.",
      placementSuccess: "Deine Anfrage zum Einstufungstest wurde gespeichert. Wir melden uns in Kuerze.",
      rateLimitError: "Zu viele Anfragen in kurzer Zeit. Bitte warte einige Minuten.",
      tooFastError: "Bitte pruefe deine Eingaben kurz und sende das Formular erneut.",
      spamError: "Deine Anfrage konnte nicht gesendet werden (Spam-Schutz).",
      genericError: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    };
  }

  return {
    nameError: "Please enter your name (at least 2 characters).",
    emailError: "Please enter a valid email address.",
    levelError: "Please select a level.",
    messageError: "Please enter a message of at least 5 characters.",
    contactSuccess: "Thank you! Your message has been received.",
    placementSuccess: "Your placement test request has been saved. We will contact you shortly.",
    rateLimitError: "Too many requests in a short time. Please wait a few minutes.",
    tooFastError: "Please take a moment to review your details and submit again.",
    spamError: "Your submission was blocked by spam protection.",
    genericError: "Something went wrong. Please try again.",
  };
}

export async function submitContactLead(_, formData) {
  const locale = String(formData.get("locale") ?? "en") === "de" ? "de" : "en";
  const m = getMessages(locale);

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    topic: String(formData.get("topic") ?? "").trim(),
    preferredLevel: String(formData.get("preferredLevel") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const schema = z.object({
    name: z.string().min(2, m.nameError),
    email: z.string().email(m.emailError),
    phone: z.string().max(40).optional().default(""),
    topic: z.string().max(120).optional().default(""),
    preferredLevel: z.string().max(60).optional().default(""),
    message: z.string().min(5, m.messageError).max(3000),
  });

  const parsed = schema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      message: null,
      fieldErrors: {
        name: fieldErrors.name?.[0] ?? null,
        email: fieldErrors.email?.[0] ?? null,
        phone: fieldErrors.phone?.[0] ?? null,
        message: fieldErrors.message?.[0] ?? null,
      },
      values,
    };
  }

  const spamCheck = await checkLeadAntiSpam({
    honeypot: String(formData.get("website") ?? ""),
    formStartedAt: formData.get("formStartedAt"),
    message: parsed.data.message,
  });

  if (!spamCheck.ok) {
    const spamMessage =
      spamCheck.reason === "RATE_LIMITED"
        ? m.rateLimitError
        : spamCheck.reason === "TOO_FAST"
          ? m.tooFastError
          : m.spamError;

    return {
      success: false,
      message: spamMessage,
      fieldErrors: {},
      values,
    };
  }

  const combinedMeta = [parsed.data.topic, parsed.data.preferredLevel].filter(Boolean).join(" • ");

  try {
    await query(
      `
        INSERT INTO "Lead" (
          "id", "type", "name", "email", "phone", "message", "preferredLevel", "locale", "status", "createdAt", "updatedAt"
        )
        VALUES ($1, 'CONTACT'::"LeadType", $2, $3, $4, $5, $6, $7, 'NEW'::"LeadStatus", NOW(), NOW())
      `,
      [
        crypto.randomUUID(),
        parsed.data.name,
        parsed.data.email.toLowerCase(),
        parsed.data.phone || null,
        parsed.data.message,
        combinedMeta || null,
        locale,
      ]
    );

    return {
      success: true,
      message: m.contactSuccess,
      fieldErrors: {},
      values: { name: "", email: "", phone: "", topic: "", preferredLevel: "", message: "" },
    };
  } catch (error) {
    console.error("Failed to save contact lead", error);
    return {
      success: false,
      message: m.genericError,
      fieldErrors: {},
      values,
    };
  }
}

export async function submitPlacementLead(_, formData) {
  const locale = String(formData.get("locale") ?? "en") === "de" ? "de" : "en";
  const m = getMessages(locale);

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    preferredLevel: String(formData.get("preferredLevel") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const schema = z.object({
    name: z.string().min(2, m.nameError),
    email: z.string().email(m.emailError),
    phone: z.string().max(40).optional().default(""),
    preferredLevel: z.string().min(1, m.levelError),
    message: z.string().max(2000).optional().default(""),
  });

  const parsed = schema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      message: null,
      fieldErrors: {
        name: fieldErrors.name?.[0] ?? null,
        email: fieldErrors.email?.[0] ?? null,
        preferredLevel: fieldErrors.preferredLevel?.[0] ?? null,
        message: fieldErrors.message?.[0] ?? null,
      },
      values,
    };
  }

  const spamCheck = await checkLeadAntiSpam({
    honeypot: String(formData.get("website") ?? ""),
    formStartedAt: formData.get("formStartedAt"),
    message: parsed.data.message,
  });

  if (!spamCheck.ok) {
    const spamMessage =
      spamCheck.reason === "RATE_LIMITED"
        ? m.rateLimitError
        : spamCheck.reason === "TOO_FAST"
          ? m.tooFastError
          : m.spamError;

    return {
      success: false,
      message: spamMessage,
      fieldErrors: {},
      values,
    };
  }

  try {
    await query(
      `
        INSERT INTO "Lead" (
          "id", "type", "name", "email", "phone", "message", "preferredLevel", "locale", "status", "createdAt", "updatedAt"
        )
        VALUES ($1, 'PLACEMENT'::"LeadType", $2, $3, $4, $5, $6, $7, 'NEW'::"LeadStatus", NOW(), NOW())
      `,
      [
        crypto.randomUUID(),
        parsed.data.name,
        parsed.data.email.toLowerCase(),
        parsed.data.phone || null,
        parsed.data.message || null,
        parsed.data.preferredLevel,
        locale,
      ]
    );

    return {
      success: true,
      message: m.placementSuccess,
      fieldErrors: {},
      values: { name: "", email: "", phone: "", preferredLevel: "", message: "" },
    };
  } catch (error) {
    console.error("Failed to save placement lead", error);
    return {
      success: false,
      message: m.genericError,
      fieldErrors: {},
      values,
    };
  }
}
