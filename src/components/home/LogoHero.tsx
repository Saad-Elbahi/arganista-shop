import Image from "next/image";
import type { ReactNode } from "react";
import { Khatam } from "@/components/moroccan/Ornaments";

/**
 * Opening scene built from the Arganista logo itself:
 * a Moroccan arch draws itself, the script "Arganista" writes from left to right,
 * then the argan branch grows out of the "A" and keeps swaying, while a few leaves drift down.
 * Then a faint zellige star mosaic appears inside the arch, a golden gleam sweeps over the script,
 * and a drop of argan oil falls from the logo and ripples on the ground line.
 * CSS only (.logo-write / .logo-grow / .leaf-fall / .sketch-line / .zellige-in / .logo-shine / .oil-drop in globals.css);
 * static with reduced motion.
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

export function LogoHero({ children }: { children: ReactNode }) {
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
            <defs>
              {/* 8-pointed zellige star, tiled */}
              <pattern id="zellige" width="56" height="56" patternUnits="userSpaceOnUse" x="20" y="8">
                <g stroke="#57724a" strokeWidth=".9">
                  <rect x="16" y="16" width="24" height="24" />
                  <rect x="16" y="16" width="24" height="24" transform="rotate(45 28 28)" />
                  <path d="M0 28h11M45 28h11M28 0v11M28 45v11" />
                </g>
              </pattern>
              <clipPath id="arch-inside">
                <path d="M72 545 V284 A228 228 0 0 1 528 284 V545 Z" />
              </clipPath>
              <radialGradient id="zellige-fade" cx="50%" cy="58%" r="55%">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset=".45" stopColor="#fff" stopOpacity=".55" />
                <stop offset="1" stopColor="#fff" stopOpacity="1" />
              </radialGradient>
              <mask id="zellige-mask">
                <rect width="600" height="560" fill="url(#zellige-fade)" />
              </mask>
            </defs>
            <g clipPath="url(#arch-inside)" className="zellige-in">
              <rect width="600" height="560" fill="url(#zellige)" mask="url(#zellige-mask)" />
            </g>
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
            {/* golden gleam passing over the written script */}
            <div aria-hidden className="logo-shine absolute inset-0" />
          </div>

          {/* a drop of argan oil falls and ripples on the ground line */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-[86%] h-[11.5%] w-6 -translate-x-1/2">
            <span className="oil-drop absolute left-1/2 top-0 block h-[14px] w-[10px] -translate-x-1/2" />
          </div>
          <span aria-hidden className="oil-ripple pointer-events-none absolute left-1/2 top-[97.3%] block h-[10px] w-[70px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#c9973f]" />
        </div>

        <div className="rise mt-10 text-center [animation-delay:3.2s]">{children}</div>
      </div>
    </section>
  );
}
