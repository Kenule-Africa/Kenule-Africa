import { handleWaitlistRegistration } from "@backend/lib/waitlist-route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** TOMORROW waitlist registration. */
export async function POST(request: Request) {
  return handleWaitlistRegistration(request, {
    list: "tomorrow",
    successMessage: "You're on the list! We'll be in touch when TOMORROW goes live.",
  });
}
