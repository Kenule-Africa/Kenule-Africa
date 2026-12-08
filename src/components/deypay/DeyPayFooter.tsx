import Image from "next/image";
import Link from "next/link";
import DeyPayLogo from "./DeyPayLogo";
import s from "./deypay.module.css";

const pageLinks = [
  { href: "#product", label: "Product" },
  { href: "#global", label: "Across Africa" },
  { href: "#markets", label: "Markets" },
  { href: "#gift-cards", label: "Gift cards" },
  { href: "#waitlist", label: "Join the waitlist" },
];

const kenuleLinks = [
  { href: "/", label: "Kenule Africa" },
  { href: "/legitlab-academy", label: "LegitLab Academy" },
  { href: "/shoutout", label: "ShoutOut" },
];

export default function DeyPayFooter() {
  return (
    <footer className="border-t border-(--dp-line) bg-white">
      <div className="mx-auto max-w-[76rem] px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <DeyPayLogo className="w-[132px]" />
            <p className="mt-5 flex items-center gap-2.5 text-[14px] text-(--dp-ink-500)">
              <Image src="/assets/logo.png" alt="" width={22} height={22} className="rounded-full" />
              A Kenule Africa product
            </p>
          </div>
          <nav aria-label="DeyPay page">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-(--dp-ink) uppercase">DeyPay</p>
            <ul className="mt-4 grid gap-2.5">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`${s.link} text-[14px] text-(--dp-ink-500) transition-colors hover:text-(--dp-ink)`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Kenule Africa">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-(--dp-ink) uppercase">Kenule Africa</p>
            <ul className="mt-4 grid gap-2.5">
              {kenuleLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`${s.link} text-[14px] text-(--dp-ink-500) transition-colors hover:text-(--dp-ink)`}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="mailto:admin@kenuleafrica.xyz" className={`${s.link} text-[14px] text-(--dp-ink-500) transition-colors hover:text-(--dp-ink)`}>
                  admin@kenuleafrica.xyz
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-(--dp-line) pt-6 text-[12px] text-(--dp-ink-500) sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Kenule Africa Ltd. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>RC: 8380017 · Jos, Plateau State, Nigeria</span>
            <span>
              Token icons:{" "}
              <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer" className={`${s.link} text-(--dp-ink-600)`}>
                Powered by CoinGecko
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
