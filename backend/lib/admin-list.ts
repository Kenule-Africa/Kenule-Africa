import { parseWaitlistId, type WaitlistId } from "../validations/waitlist";

/**
 * Which waitlist an admin request is about, from `?list=`. Missing means TOMORROW, so the
 * original dashboard and any saved links keep working. Unknown values return null (400).
 */
export function readAdminList(url: URL): WaitlistId | null {
  const value = url.searchParams.get("list");
  return value === null ? "tomorrow" : parseWaitlistId(value);
}
