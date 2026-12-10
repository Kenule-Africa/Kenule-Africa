const EMAIL_PATTERN = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i;

/** Waitlists stored in waitlist_subscribers.event (see migration 003). */
export const WAITLISTS = ["tomorrow", "deypay"] as const;
export type WaitlistId = (typeof WAITLISTS)[number];

export function parseWaitlistId(value: unknown): WaitlistId | null {
  return typeof value === "string" && (WAITLISTS as readonly string[]).includes(value) ? (value as WaitlistId) : null;
}

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) return null;
  return email;
}

/**
 * Accepts `{ email }`, optionally with the `website` honeypot field that real visitors never
 * fill in. Any other key rejects the request.
 */
export function parseWaitlistBody(value: unknown): { email: string; honeypot: boolean } | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const body = value as Record<string, unknown>;
  const keys = Object.keys(body);
  if (!Object.hasOwn(body, "email") || keys.some((key) => key !== "email" && key !== "website")) return null;
  if (Object.hasOwn(body, "website") && typeof body.website !== "string") return null;
  const email = normalizeEmail(body.email);
  if (!email) return null;
  return { email, honeypot: typeof body.website === "string" && body.website.trim().length > 0 };
}
