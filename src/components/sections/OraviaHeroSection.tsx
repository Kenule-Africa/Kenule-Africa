import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function OraviaHeroSection({ deyPayHref = null }: { deyPayHref?: string | null }) {
  const initiatives = [
    {
      name: "DeyPay",
      category: "Fintech Rails",
      logo: "/assets/deypay/deypay-mark.png",
      href: deyPayHref ?? "#ventures",
      isExternal: false,
    },
    {
      name: "LegitLab",
      category: "Talent Academy",
      logo: "/assets/legitlab.png",
      href: "/legitlab-academy",
      isExternal: false,
    },
    {
      name: "Jos Tech Expo",
      category: "Innovation Summit",
      logo: "/assets/joetechexpo.png",
      href: "#ventures",
      isExternal: false,
    },
    {
      name: "ShoutOut",
      category: "Creator Agency",
      logo: "/assets/shoutout/shoutout-mark-white.png",
      href: "/shoutout",
      isExternal: false,
    },
  ];

  return (
    <>
      {/* HERO SECTION: copy on the left, the 3D Africa (fixed background) left open on the right. */}
      <section className="relative z-10 mx-auto flex min-h-[88vh] w-full max-w-7xl items-center px-4 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24 lg:px-0">
        <div className="relative z-10 w-full max-w-2xl">
          <p className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-[#EAEAEA] bg-white/80 py-1.5 pr-4 pl-2.5 text-xs font-medium whitespace-nowrap text-[#555555] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f0b90b]" aria-hidden="true" />
            Technology company · Jos, Nigeria
          </p>

          <h1
            className="hero-reveal mt-7 font-sans text-[2.75rem] leading-[0.98] font-semibold tracking-tighter text-[#111111] sm:mt-8 sm:text-7xl lg:text-[5.5rem]"
            style={{ animationDelay: "90ms" }}
          >
            African Reality.
            <br />
            <span className="text-[#8a8a8a]">Engineered.</span>
          </h1>

          <p
            className="hero-reveal mt-6 max-w-md text-base leading-relaxed text-[#555555] sm:mt-8 sm:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            We build the products, platforms and talent that move Africa forward.
          </p>

          <div
            className="hero-reveal mt-9 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center"
            style={{ animationDelay: "260ms" }}
          >
            <a
              href="#ventures"
              className="group relative isolate flex items-center justify-center gap-2 overflow-hidden rounded bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-[background-color,box-shadow] duration-300 hover:bg-black hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span className="shimmer-layer pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <span className="relative z-10">Explore our ventures</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="group flex items-center justify-center gap-2 rounded border border-[#E2E2E2] bg-white/80 px-7 py-3.5 text-sm font-medium text-[#111111] backdrop-blur-sm transition-colors duration-300 hover:border-[#BDBDBD] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              Our story
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <dl
            className="hero-reveal mt-14 flex max-w-md flex-wrap gap-x-10 gap-y-4 border-t border-[#E6E6E6] pt-6 sm:mt-16"
            style={{ animationDelay: "340ms" }}
          >
            {[
              ["Based in", "Jos, Nigeria"],
              ["Building", "Fintech · Talent"],
              ["RC", "8380017"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[10px] tracking-[0.16em] whitespace-nowrap text-[#888888] uppercase">{label}</dt>
                <dd className="mt-1.5 text-sm font-semibold tracking-tight whitespace-nowrap text-[#111111] sm:text-base">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ECOSYSTEM LOGOS TICKER */}
      <section className="border-y border-neutral-800 py-10 sm:py-12 bg-black z-10 relative px-4 sm:px-8 lg:px-0">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <div className="text-center lg:text-left shrink-0">
            <p className="text-xs sm:text-sm font-mono font-bold text-white uppercase tracking-[0.2em] whitespace-nowrap">
              KENULE INITIATIVES & HUBS
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-end gap-x-8 sm:gap-x-12 lg:gap-x-14 gap-y-6 w-full lg:w-auto">
            {initiatives.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 sm:gap-3.5 group transition-all duration-300 hover:opacity-100 opacity-90"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image
                    src={item.logo}
                    alt={`${item.name} Logo`}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain drop-shadow-sm"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-[#f0b90b] transition-colors">
                    {item.name}
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
