import { NextResponse } from "next/server";
import { registerWaitlistEmail } from "../services/waitlist.service";
import { parseWaitlistBody, type WaitlistId } from "../validations/waitlist";
import { getClientAddress, hasSameOrigin, jsonError, jsonSuccess } from "./http";
import { consumeRateLimit } from "./rate-limit";

type Options = {
  list: WaitlistId;
  successMessage: string;
  /** Reject requests whose Origin is not this site (browser forms always send it). */
  requireSameOrigin?: boolean;
};

const UNAVAILABLE = "Registration is temporarily unavailable. Please try again shortly.";

/**
 * The public registration flow shared by every waitlist: content checks, per-list IP and
 * email rate limits, strict body parsing, a silent honeypot, and duplicate handling.
 */
export async function handleWaitlistRegistration(request: Request, { list, successMessage, requireSameOrigin = false }: Options) {
  if (requireSameOrigin && !hasSameOrigin(request)) return jsonError("Request origin could not be verified.", 403);
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return jsonError("Send the registration as JSON.", 415);
  }
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 4096) return jsonError("Request is too large.", 413);

  // TOMORROW keeps its original key names so existing limits carry over.
  const prefix = list === "tomorrow" ? "waitlist" : `waitlist:${list}`;

  const ipLimit = await consumeRateLimit(`${prefix}:ip:${getClientAddress(request)}`, 8, 60 * 60);
  if (ipLimit.unavailable) return jsonError(UNAVAILABLE, 503);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many attempts. Please try again later." },
      { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": "3600" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Enter a valid email address.", 400);
  }
  const parsed = parseWaitlistBody(body);
  if (!parsed) return jsonError("Enter a valid email address.", 400);

  // Bots that fill the hidden field get the normal success response and nothing is stored.
  if (parsed.honeypot) return jsonSuccess({ message: successMessage }, 201);

  const emailLimit = await consumeRateLimit(`${prefix}:email:${parsed.email}`, 3, 60 * 60);
  if (emailLimit.unavailable) return jsonError(UNAVAILABLE, 503);
  if (!emailLimit.allowed) return jsonError("Too many attempts for this email. Please try again later.", 429);

  try {
    const result = await registerWaitlistEmail(parsed.email, list);
    if (result.kind === "duplicate") {
      return jsonError("This email is already on the waitlist.", 409, { code: "DUPLICATE_EMAIL" });
    }
    return jsonSuccess({ message: successMessage }, 201);
  } catch (error) {
    console.error(`Waitlist registration failed (${list})`, error);
    return jsonError("We could not complete your registration. Please try again.", 500);
  }
}
