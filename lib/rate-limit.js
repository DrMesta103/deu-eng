import { headers } from "next/headers";

const globalForRateLimit = globalThis;
const rateBuckets = globalForRateLimit.leadRateBuckets ?? new Map();

if (process.env.NODE_ENV !== "production") {
  globalForRateLimit.leadRateBuckets = rateBuckets;
}

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const MIN_FORM_FILL_MS = 2000; // 2 seconds

export async function getClientIp() {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  return headerList.get("x-real-ip") ?? "unknown";
}

export async function checkLeadAntiSpam({ honeypot, formStartedAt, message }) {
  // 1. Honeypot check: bots fill hidden fields
  if (honeypot && honeypot.trim().length > 0) {
    return { ok: false, reason: "SPAM" };
  }

  // 2. Time-to-submit check: bots submit instantaneously
  const startedAt = Number(formStartedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FORM_FILL_MS) {
    return { ok: false, reason: "TOO_FAST" };
  }

  // 3. Excessive URL spam check
  const urlMatches = (message ?? "").match(/https?:\/\//gi) ?? [];
  if (urlMatches.length > 2) {
    return { ok: false, reason: "SPAM" };
  }

  // 4. Sliding-window rate limit per IP
  const ip = await getClientIp();
  const now = Date.now();
  const recentTimestamps = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);

  if (recentTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(ip, recentTimestamps);
    return { ok: false, reason: "RATE_LIMITED" };
  }

  recentTimestamps.push(now);
  rateBuckets.set(ip, recentTimestamps);

  return { ok: true };
}
