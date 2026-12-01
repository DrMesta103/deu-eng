"use server";

import crypto from "node:crypto";
import { z } from "zod";
import { query } from "@/lib/db";

const contactLeadSchema = z.object({
  locale: z.enum(["en", "de"]),
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().default(""),
  topic: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(5, "Please enter a short message."),
});

const placementLeadSchema = z.object({
  locale: z.enum(["en", "de"]),
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().default(""),
  preferredLevel: z.string().trim().min(1, "Please select a level."),
  message: z.string().trim().max(2000).optional().default(""),
});

function getMessages(locale) {
  if (locale === "de") {
    return {
      contactSuccess: "Vielen Dank! Deine Nachricht wurde erfolgreich gesendet.",
      placementSuccess: "Deine Anfrage zum Einstufungstest wurde gespeichert. Wir melden uns in Kuerze.",
      genericError: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    };
  }

  return {
    contactSuccess: "Thank you! Your message has been received.",
    placementSuccess: "Your placement test request has been saved. We will contact you shortly.",
    genericError: "Something went wrong. Please try again.",
  };
}

export async function submitContactLead(_, formData) {
  const locale = String(formData.get("locale") ?? "en") === "de" ? "de" : "en";
  const messages = getMessages(locale);

  const raw = {
    locale,
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    topic: String(formData.get("topic") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactLeadSchema.safeParse(raw);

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
    };
  }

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
        parsed.data.topic || null,
        parsed.data.locale,
      ]
    );

    return {
      success: true,
      message: messages.contactSuccess,
      fieldErrors: {},
    };
  } catch (error) {
    console.error("Failed to save contact lead", error);
    return {
      success: false,
      message: messages.genericError,
      fieldErrors: {},
    };
  }
}

export async function submitPlacementLead(_, formData) {
  const locale = String(formData.get("locale") ?? "en") === "de" ? "de" : "en";
  const messages = getMessages(locale);

  const raw = {
    locale,
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    preferredLevel: String(formData.get("preferredLevel") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = placementLeadSchema.safeParse(raw);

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
        parsed.data.locale,
      ]
    );

    return {
      success: true,
      message: messages.placementSuccess,
      fieldErrors: {},
    };
  } catch (error) {
    console.error("Failed to save placement lead", error);
    return {
      success: false,
      message: messages.genericError,
      fieldErrors: {},
    };
  }
}
