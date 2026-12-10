import { getSupabaseAdminClient } from "../lib/supabase";
import type { WaitlistId } from "../validations/waitlist";

/** Adds an email to one waitlist. Uniqueness is per list: (event, email). */
export async function registerWaitlistEmail(email: string, list: WaitlistId = "tomorrow") {
  const { data, error } = await getSupabaseAdminClient()
    .from("waitlist_subscribers")
    .insert({ email, event: list })
    .select("id, email, event, created_at")
    .single();

  if (error?.code === "23505") return { kind: "duplicate" as const };
  if (error) throw error;
  return { kind: "created" as const, subscriber: data };
}
