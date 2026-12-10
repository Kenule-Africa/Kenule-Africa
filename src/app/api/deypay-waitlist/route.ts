import { jsonError } from "@backend/lib/http";
import { handleWaitlistRegistration } from "@backend/lib/waitlist-route";
import { isDeyPayEnabled } from "@/lib/features";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** DeyPay waitlist registration. Unavailable (404) unless DEYPAY=enabled, like the page. */
export async function POST(request: Request) {
  if (!isDeyPayEnabled()) return jsonError("Not found.", 404);
  return handleWaitlistRegistration(request, {
    list: "deypay",
    successMessage: "You're on the DeyPay waitlist. We'll let you know when DeyPay opens.",
    requireSameOrigin: true,
  });
}
