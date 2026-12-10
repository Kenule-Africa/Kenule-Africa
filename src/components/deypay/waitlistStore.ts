/**
 * DeyPay waitlist registration.
 *
 * The form talks only to the `WaitlistStore` interface. `apiWaitlistStore` registers the
 * email with the server (POST /api/deypay-waitlist, stored in Supabase alongside the TOMORROW
 * list) and remembers on this device that the visitor has joined, so a returning visitor sees
 * their confirmation instead of the form. The device memory is a convenience only; the server
 * is the record.
 */

export type WaitlistEntry = { email: string; savedAt: string };

export type RegisterResult =
  | { status: "saved"; entry: WaitlistEntry }
  | { status: "duplicate"; entry: WaitlistEntry }
  | { status: "invalid"; message: string }
  | { status: "limited"; message: string }
  | { status: "unavailable"; message: string };

export interface WaitlistStore {
  /** Emails this device has registered, newest first. */
  list(): WaitlistEntry[];
  /** `honeypot` is the hidden field's value; real visitors leave it empty. */
  register(email: string, honeypot?: string): Promise<RegisterResult>;
}

const ENDPOINT = "/api/deypay-waitlist";
const STORAGE_KEY = "kenule.deypay.waitlist.v1";
const MAX_EMAIL_LENGTH = 254;
// Matches the server's rule closely enough to catch typos before a round trip.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const GENERIC_ERROR = "We couldn't complete your registration. Please try again.";

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateEmail(raw: string): string | null {
  const email = normalizeEmail(raw);
  if (!email) return "Enter your email address.";
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return "Enter a valid email address, like name@example.com.";
  }
  return null;
}

function isEntry(value: unknown): value is WaitlistEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Record<string, unknown>;
  return typeof entry.email === "string" && typeof entry.savedAt === "string";
}

function readRemembered(): WaitlistEntry[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isEntry) : [];
  } catch {
    return [];
  }
}

function remember(email: string): WaitlistEntry {
  const existing = readRemembered();
  const found = existing.find((entry) => entry.email === email);
  if (found) return found;
  const entry = { email, savedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, entry]));
  } catch {
    // Private browsing or blocked storage: the registration still succeeded on the server.
  }
  return entry;
}

export const apiWaitlistStore: WaitlistStore = {
  list() {
    return readRemembered().sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  },

  async register(raw, honeypot = "") {
    const problem = validateEmail(raw);
    if (problem) return { status: "invalid", message: problem };
    const email = normalizeEmail(raw);

    let response: Response;
    try {
      response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(honeypot ? { email, website: honeypot } : { email }),
      });
    } catch {
      return { status: "unavailable", message: "You appear to be offline. Check your connection and try again." };
    }

    const body: { error?: unknown } | null = await response.json().catch(() => null);
    const serverMessage = typeof body?.error === "string" ? body.error : null;

    if (response.status === 201) return { status: "saved", entry: remember(email) };
    if (response.status === 409) return { status: "duplicate", entry: remember(email) };
    if (response.status === 400) return { status: "invalid", message: serverMessage ?? "Enter a valid email address." };
    if (response.status === 429) return { status: "limited", message: serverMessage ?? "Too many attempts. Please try again later." };
    return { status: "unavailable", message: serverMessage ?? GENERIC_ERROR };
  },
};
