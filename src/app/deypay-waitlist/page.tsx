import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DeyPayFooter from "@/components/deypay/DeyPayFooter";
import DeyPayHeader from "@/components/deypay/DeyPayHeader";
import DeyPayMotion from "@/components/deypay/DeyPayMotion";
import Ecosystem from "@/components/deypay/Ecosystem";
import GiftCards from "@/components/deypay/GiftCards";
import Global from "@/components/deypay/Global";
import Hero from "@/components/deypay/Hero";
import Journey from "@/components/deypay/Journey";
import Predictions from "@/components/deypay/Predictions";
import Trust from "@/components/deypay/Trust";
import UseCases from "@/components/deypay/UseCases";
import Waitlist, { Faq } from "@/components/deypay/Waitlist";
import s from "@/components/deypay/deypay.module.css";
import { DEYPAY_PATH, isDeyPayEnabled } from "@/lib/features";

const title = "DeyPay | Hold dollars. Pay in naira.";
const description =
  "DeyPay, from Kenule Africa: dollar wallets, naira payments, transfers across 21 African countries, gift cards and African prediction markets. Join the waitlist.";

export function generateMetadata(): Metadata {
  // When the feature is off the page 404s; keep it out of search results too.
  if (!isDeyPayEnabled()) return { title: "Page not found", robots: { index: false, follow: false } };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: DEYPAY_PATH },
    openGraph: {
      title,
      description,
      url: `https://kenuleafrica.xyz${DEYPAY_PATH}`,
      siteName: "Kenule Africa",
      type: "website",
      images: [{ url: "/assets/depay.png", width: 500, height: 245, alt: "DeyPay" }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: ["/assets/depay.png"],
    },
  };
}

export default function DeyPayWaitlistPage() {
  // Server-side gate: with DEYPAY anything other than "enabled", this route renders the
  // framework's not-found page with an HTTP 404 status.
  if (!isDeyPayEnabled()) notFound();

  return (
    <div className={s.page}>
      <DeyPayMotion />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-(--dp-ink) focus:px-5 focus:py-3 focus:text-[14px] focus:text-white"
      >
        Skip to content
      </a>
      <DeyPayHeader />
      <main id="main">
        <Hero />
        <Ecosystem />
        <UseCases />
        <Global />
        <Predictions />
        <GiftCards />
        <Journey />
        <Trust />
        <Faq />
        <Waitlist />
      </main>
      <DeyPayFooter />
    </div>
  );
}
