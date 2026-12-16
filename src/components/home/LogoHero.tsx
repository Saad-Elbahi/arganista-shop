import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Khatam } from "@/components/moroccan/Ornaments";

/**
 * Opening scene built from the Arganista logo itself:
 * a Moroccan arch draws itself, the script "Arganista" writes from left to right,
 * then the argan branch grows out of the "A" and keeps swaying, while a few leaves drift down.
 * Optional: real products pop out around the arch once the logo is drawn and keep floating; each links to its page.
 * CSS only (.prod-pop / .prod-float too; .logo-write / .logo-grow / .leaf-fall / .sketch-line in globals.css); static with reduced motion.
 */

const leaves = [
  { left: "8%", size: 18, dur: "17s", delay: "3s" },
  { left: "22%", size: 12, dur: "21s", delay: "8s" },
  { left: "71%", size: 16, dur: "19s", delay: "4.5s" },
  { left: "86%", size: 11, dur: "23s", delay: "10s" },
  { left: "48%", size: 10, dur: "25s", delay: "13s" },
];

function Leaf({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.6} viewBox="0 0 20 32" aria-hidden>
      <path d="M10 1C3 9 2 20 10 31 18 20 17 9 10 1Z" fill="#57724a" opacity=".55" />
      <path d="M10 4v26" stroke="#f7f1e6" strokeWidth=".8" opacity=".6" />
    </svg>
  );
}

export type HeroProduct = { href: string; name: string; image: string };

/** spots around the arch (relative to the arch box): mobile hugs the arch, desktop sits further out */
const spots = [
  "left-[-3%] top-[26%] sm:left-[-36%] sm:top-[14%]",
  "right-[-3%] top-[26%] sm:right-[-36%] sm:top-[14%]",
  "left-[-2%] top-[84%] sm:left-[-28%] sm:top-[60%]",
  "right-[-2%] top-[84%] sm:right-[-28%] sm:top-[60%]",
];

export function LogoHero({ children, products = [] }: { children: ReactNode; products?: HeroProduct[] }) {
  return (
    <section className="relative overflow-hidden bg-parchment text-bark">
      {/* drifting argan leaves */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {leaves.map((l, i) => (
          <span key={i} className="leaf-fall absolute" style={{ left: l.left, animationDuration: l.dur, animationDelay: l.delay }}>
            <Leaf size={l.size} />
          </span>
        ))}
      </div>
      {/* warm light behind the logo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(214,180,120,.22),transparent_60%)]" />

      <div className="relative mx-auto flex min-h-[calc(100svh-7rem)] max-w-5xl flex-col items-center justify-center px-5 pb-12 pt-8">
        <div className="relative aspect-[600/560] w-full max-w-[520px]" dir="ltr">
          {/* Moroccan arch framing the logo */}
          <svg viewBox="0 0 600 560" className="absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round" aria-hidden>
            <path d="M50 545 V280 A250 250 0 0 1 550 280 V545" pathLength={1} className="sketch-line" stroke="#57724a" strokeWidth="1.3" opacity=".6" />
            <path d="M72 545 V284 A228 228 0 0 1 528 284 V545" pathLength={1} className="sketch-line late" stroke="#4a3a1c" strokeWidth=".7" opacity=".3" />
            <path d="M0 545 H600" pathLength={1} className="sketch-line later" stroke="#4a3a1c" strokeWidth=".8" opacity=".35" />
          </svg>
          <div className="sketch-glow absolute left-1/2 top-[1.5%] -translate-x-1/2 -translate-y-1/2 text-leaf">
            <Khatam size={24} />
          </div>

          {/* the logo, in two layers */}
          <div className="absolute left-[11%] top-[38%] aspect-[900/535] w-[78%]">
            <Image src="/images/brand/logo-script.png" alt="Arganista" fill priority sizes="(min-width: 640px) 410px, 70vw" className="logo-write object-contain" />
            <Image src="/images/brand/logo-leaf.png" alt="" fill priority sizes="(min-width: 640px) 410px, 70vw" className="logo-grow object-contain" />
          </div>

          {/* real products appear around the arch and float */}
          {products.slice(0, 4).map((p, i) => (
            <div key={p.href} className={`prod-pop absolute z-10 ${spots[i]}`} style={{ animationDelay: `${3.3 + i * 0.25}s` }}>
              <Link
                href={p.href}
                className="prod-float group flex flex-col items-center"
                style={{ animationDuration: `${5.5 + i * 0.7}s`, animationDelay: `${i * -1.3}s` }}
              >
                <span className="relative block h-16 w-16 overflow-hidden rounded-full bg-white shadow-[0_10px_28px_-10px_rgba(74,58,28,.55)] ring-4 ring-white transition duration-300 group-hover:scale-110 sm:h-28 sm:w-28">
                  <Image src={p.image} alt={p.name} fill sizes="(min-width: 640px) 112px, 64px" className="object-cover" />
                </span>
                <span className="mt-2 hidden max-w-[150px] text-center text-[12.5px] leading-snug text-bark/80 transition group-hover:text-leaf sm:block">
                  {p.name}
                  <span className="mt-0.5 block text-[11px] text-leaf opacity-0 transition group-hover:opacity-100">→</span>
                </span>
              </Link>
            </div>
          ))}
        </div>

        <div className="rise mt-10 text-center [animation-delay:3.2s]">{children}</div>
      </div>
    </section>
  );
}
