/**
 * Server-side feature configuration. Read only from server components, route handlers,
 * metadata and sitemap code: these variables have no NEXT_PUBLIC_ prefix, so they are
 * never sent to the browser. Client components receive the result as a prop.
 *
 * Statically rendered pages (the homepage, the sitemap, the DeyPay page) evaluate this at
 * build time, so changing a value needs a rebuild and redeploy in production and a dev
 * server restart locally. See docs/DEYPAY_WAITLIST_PROGRESS.md.
 */

export const DEYPAY_PATH = "/deypay-waitlist";

/**
 * `DEYPAY=enabled` turns on the DeyPay showcase, its navigation links and its sitemap
 * entry. Anything else, including a missing, empty or misspelt value, means disabled.
 * Surrounding whitespace and letter case are ignored.
 */
export function isDeyPayEnabled(): boolean {
  // Tolerates surrounding quotes, as dashboards sometimes store `"enabled"` literally.
  const value = process.env.DEYPAY?.trim().replace(/^(["'])(.*)\1$/, "$2").trim().toLowerCase();
  return value === "enabled";
}

/** The DeyPay page link when the feature is on, otherwise null. */
export function deyPayHref(): string | null {
  return isDeyPayEnabled() ? DEYPAY_PATH : null;
}
