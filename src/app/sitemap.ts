import { MetadataRoute } from "next";
import { DEYPAY_PATH, isDeyPayEnabled } from "@/lib/features";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://kenuleafrica.xyz/legitlab-academy", lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: "https://kenuleafrica.xyz/shoutout", lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    // Listed only while DEYPAY=enabled (see src/lib/features.ts).
    ...(isDeyPayEnabled()
      ? [{ url: `https://kenuleafrica.xyz${DEYPAY_PATH}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 }]
      : []),
    {
      url: "https://kenuleafrica.xyz",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
