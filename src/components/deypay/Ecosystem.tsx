import type { CSSProperties } from "react";
import { ArrowLeftRight, ArrowUpRight, AtSign, ChartLine, Gift, Globe, History, Landmark, Wallet } from "lucide-react";
import { capabilities, type CapabilityIcon } from "@/data/deypay";
import { SectionHead } from "./ui";
import s from "./deypay.module.css";

const icons: Record<CapabilityIcon, typeof Wallet> = {
  wallets: Wallet,
  send: AtSign,
  bank: Landmark,
  global: Globe,
  convert: ArrowLeftRight,
  markets: ChartLine,
  giftcards: Gift,
  activity: History,
};

const delay = (ms: number) => ({ "--dp-delay": `${ms}ms` }) as CSSProperties;

/** The ecosystem at a glance: every capability, one tap from its demonstration. */
export default function Ecosystem() {
  return (
    <section id="product" aria-labelledby="product-title" className="scroll-mt-20 border-t border-(--dp-line)">
      <div className="mx-auto max-w-[76rem] px-5 py-20 sm:px-8 lg:py-28">
        <SectionHead id="product-title" eyebrow="One app" title="Everything money does," accent="in one place." />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-4">
          {capabilities.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.name} data-dp-reveal style={delay((index % 4) * 70)}>
                <a
                  href={item.href}
                  className={`${s.lift} group relative flex h-full flex-col rounded-[20px] border border-(--dp-line) bg-white p-4 sm:p-6`}
                >
                  <span className={`${s.liftIcon} flex size-10 items-center justify-center rounded-full bg-(--dp-plum-50) text-(--dp-plum) sm:size-11`}>
                    <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="mt-6 block text-[15px] leading-tight font-semibold tracking-[-0.01em] text-(--dp-ink) sm:mt-10 sm:text-[17px]">
                    {item.name}
                  </span>
                  <span className="mt-1.5 block text-[13px] leading-snug text-(--dp-ink-500) sm:text-[14px]">{item.line}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="absolute top-4 right-4 size-4 text-(--dp-ink-300) transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--dp-plum) group-focus-visible:text-(--dp-plum) sm:top-6 sm:right-6"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
