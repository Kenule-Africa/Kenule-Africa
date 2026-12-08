/**
 * Temporary, device-only persistence for the DeyPay waitlist.
 *
 * The form talks only to the `WaitlistStore` interface. When the central waitlist
 * service exists, write another implementation (for example one that POSTs to an API)
 * and pass it to the form instead of `localWaitlistStore`. Nothing here sends data
 * anywhere: entries stay in this browser's localStorage.
 */

export type WaitlistEntry = { email: string; savedAt: string };

export type RegisterResult =
  | { status: "saved"; entry: WaitlistEntry }
  | { status: "duplicate"; entry: WaitlistEntry }
  | { status: "invalid"; message: string }
  | { status: "unavailable" };

export interface WaitlistStore {
  /** Entries already saved, newest first. Returns null when storage cannot be read. */
  list(): WaitlistEntry[] | null;
  register(email: string): RegisterResult;
}

const STORAGE_KEY = "kenule.deypay.waitlist.v1";
const MAX_EMAIL_LENGTH = 254;
// Practical check: one @, a dot in the domain, no spaces. Real verification belongs to the backend.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

function read(): WaitlistEntry[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    // Corrupt or foreign data is treated as empty rather than failing the form.
    return Array.isArray(parsed) ? parsed.filter(isEntry) : [];
  } catch {
    return null;
  }
}

export const localWaitlistStore: WaitlistStore = {
  list() {
    const entries = read();
    return entries && [...entries].sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  },

  register(raw) {
    const problem = validateEmail(raw);
    if (problem) return { status: "invalid", message: problem };

    const email = normalizeEmail(raw);
    const entries = read();
    if (entries === null) return { status: "unavailable" };

    const existing = entries.find((entry) => entry.email === email);
    if (existing) return { status: "duplicate", entry: existing };

    const entry: WaitlistEntry = { email, savedAt: new Date().toISOString() };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...entries, entry]));
    } catch {
      // Private browsing, a full quota or blocked storage.
      return { status: "unavailable" };
    }
    return { status: "saved", entry };
  },
};
