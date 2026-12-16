import Image from "next/image";
import type { ReactNode } from "react";
import { Khatam } from "@/components/moroccan/Ornaments";

/**
 * Opening scene built from the Arganista logo itself:
 * a warm dawn rises behind a Moroccan arch that draws itself (with a string of pearls along it),
 * the script "Arganista" writes from left to right, the argan branch grows out of the "A" and sways,
 * argan leaves twirl down, golden dust floats up, and the text arrives line by line.
 * CSS only (.hero-sun / .hero-rays / .dust / .leaf-fall / .leaf-spin / .logo-write / .logo-grow / .rise-stagger in globals.css);
 * static with reduced motion.
 */

const leaves = [
  { left: "6%", size: 18, dur: "17s", delay: "2.6s", spin: "3.6s" },
  { left: "18%", size: 12, dur: "21s", delay: "7s", spin: "2.8s" },
  { left: "31%", size: 14, dur: "24s", delay: "11s", spin: "4.2s" },
  { left: "64%", size: 13, dur: "22s", delay: "9s", spin: "3.1s" },
  { left: "74%", size: 17, dur: "19s", delay: "4s", spin: "3.9s" },
  { left: "88%", size: 11, dur: "23s", delay: "6s", spin: "2.6s" },
  { left: "47%", size: 10, dur: "26s", delay: "14s", spin: "3.3s" },
];

// golden dust: [left %, size px, duration s, delay s]
const dust: [number, number, number, number][] = [
  [12, 3, 13, 1.5], [21, 2, 16, 4], [28, 4, 12, 0.5], [36, 2, 15, 6], [43, 3, 14, 2.5],
  [52, 2, 17, 5], [58, 4, 13, 1], [66, 2, 15, 3.5], [73, 3, 12, 7], [81, 2, 16, 2],
  [88, 3, 14, 4.5], [33, 2, 18, 9], [61, 3, 16, 10], [47, 4, 15, 8],
];

function Leaf({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.6} viewBox="0 0 20 32" aria-hidden>
      <path d="M10 1C3 9 2 20 10 31 18 20 17 9 10 1Z" fill="#57724a" opacity=".6" />
      <path d="M10 4v26" stroke="#f7f1e6" strokeWidth=".8" opacity=".6" />
    </svg>
  );
}

export function LogoHero({ children }: { children: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-parchment text-bark">
      {/* dawn over the valley: a warm sun rises behind the arch, with slow light rays */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-rays absolute left-1/2 top-[42%] h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="hero-sun absolute left-1/2 top-[42%] h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>

      {/* golden dust floating up */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {dust.map(([left, size, dur, delay], i) => (
          <span
            key={i}
            className="dust absolute bottom-0 block rounded-full"
            style={{ left: `${left}%`, width: size, height: size, animationDuration: `${dur}s, ${2 + (i % 3)}s`, animationDelay: `${delay}s, ${delay}s` }}
          />
        ))}
      </div>

      {/* argan leaves twirling down */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {leaves.map((l, i) => (
          <span key={i} className="leaf-fall absolute" style={{ left: l.left, animationDuration: l.dur, animationDelay: l.delay }}>
            <span className="leaf-spin block" style={{ animationDuration: l.spin }}>
              <Leaf size={l.size} />
            </span>
          </span>
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-7rem)] max-w-5xl flex-col items-center justify-center px-5 pb-12 pt-8">
        <div className="relative aspect-[600/560] w-full max-w-[520px]" dir="ltr">
          {/* Moroccan arch framing the logo */}
          <svg viewBox="0 0 600 560" className="absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round" aria-hidden>
            <defs>
              <mask id="pearls-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="560">
                <path d="M94 545 V292 A206 206 0 0 1 506 292 V545" pathLength={1} className="sketch-line pearls" stroke="#fff" strokeWidth="16" />
              </mask>
            </defs>
            <path d="M50 545 V280 A250 250 0 0 1 550 280 V545" pathLength={1} className="sketch-line" stroke="#57724a" strokeWidth="1.4" opacity=".65" />
            <path d="M72 545 V284 A228 228 0 0 1 528 284 V545" pathLength={1} className="sketch-line late" stroke="#4a3a1c" strokeWidth=".8" opacity=".32" />
            {/* string of pearls along the arch */}
            <path d="M94 545 V292 A206 206 0 0 1 506 292 V545" mask="url(#pearls-reveal)" stroke="#b88a3e" strokeWidth="3.4" strokeDasharray="0 13" opacity=".55" />
            <path d="M0 545 H600" pathLength={1} className="sketch-line later" stroke="#4a3a1c" strokeWidth=".8" opacity=".35" />
            {/* small diamonds at the foot of the arch */}
            <path d="M50 537 l8 8 -8 8 -8 -8Z M550 537 l8 8 -8 8 -8 -8Z" className="sketch-glow" fill="#57724a" opacity=".7" />
          </svg>
          <div className="sketch-glow absolute left-1/2 top-[1.5%] -translate-x-1/2 -translate-y-1/2 text-leaf">
            <span className="khatam-spin block">
              <Khatam size={26} />
            </span>
          </div>

          {/* the logo, in two layers */}
          <div className="absolute left-[11%] top-[38%] aspect-[900/535] w-[78%]">
            {/* faint guide of the script, painted at once (calligraphy guideline; also lets the browser show the logo immediately) */}
            <Image src="/images/brand/logo-script.png" alt="" fill priority sizes="(min-width: 640px) 410px, 70vw" className="object-contain opacity-[.14]" />
            <Image src="/images/brand/logo-script.png" alt="Arganista" fill priority sizes="(min-width: 640px) 410px, 70vw" className="logo-write object-contain" />
            <Image src="/images/brand/logo-leaf.png" alt="" fill priority sizes="(min-width: 640px) 410px, 70vw" className="logo-grow object-contain" />
          </div>
        </div>

        <div className="rise-stagger mt-10 text-center">{children}</div>
      </div>
    </section>
  );
}
