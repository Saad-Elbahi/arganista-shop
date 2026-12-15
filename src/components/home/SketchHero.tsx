import Image from "next/image";
import type { ReactNode } from "react";
import { Khatam } from "@/components/moroccan/Ornaments";

/**
 * Opening scene: an architect's sketch of the boutique draws itself on Ourika clay,
 * then our own shop photos "develop" inside the two arches, and the star lights up.
 * Pure CSS animation (see .sketch-* in globals.css); still image with reduced motion.
 */

// both lines of a "hand-drawn" stroke: the main line plus a fainter, slightly offset echo
function Stroke({ d, cls = "" }: { d: string; cls?: string }) {
  return (
    <>
      <path d={d} pathLength={1} className={`sketch-line ${cls}`} strokeWidth="1.1" />
      <path d={d} pathLength={1} className={`sketch-line later ${cls}`} strokeWidth=".6" opacity=".45" transform="translate(1.6 -1.2)" />
    </>
  );
}

// the "× × ×" stitching from the boutique signage, as the lintel pattern
const stitches = Array.from({ length: 21 }, (_, i) => 80 + i * 22).filter((x) => x < 270 || x > 330);

export function SketchHero({
  left = { src: "/images/boutique/facade.jpg", position: "38% 62%" },
  right = { src: "/images/boutique/etageres.jpg", position: "60% 50%" },
  alt,
  children,
  priority = true,
}: {
  left?: { src: string; position: string };
  right?: { src: string; position: string };
  alt: string;
  children: ReactNode;
  priority?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-clay text-parchment">
      {/* soft light from above, like the shelf spots in the boutique */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,226,190,.16),transparent_70%)]" />
      <div className="relative mx-auto flex min-h-[calc(100svh-7rem)] max-w-5xl flex-col items-center justify-center px-5 pb-12 pt-6">
        <div className="relative aspect-[600/420] w-full max-w-[640px]">
          {/* photos inside the arches */}
          <div className="sketch-print arch absolute left-[16.67%] top-[35.71%] h-[54.76%] w-[33.33%] overflow-hidden">
            <Image src={left.src} alt={alt} fill priority={priority} sizes="(min-width: 640px) 220px, 34vw" className="object-cover" style={{ objectPosition: left.position }} />
            <div className="absolute inset-0 bg-clay/25 mix-blend-multiply" />
          </div>
          <div className="sketch-print arch absolute left-[56.67%] top-[35.71%] h-[54.76%] w-[26.67%] overflow-hidden [animation-delay:1.9s]">
            <Image src={right.src} alt="" fill priority={priority} sizes="(min-width: 640px) 180px, 27vw" className="object-cover" style={{ objectPosition: right.position }} />
            <div className="absolute inset-0 bg-clay/25 mix-blend-multiply" />
          </div>

          <svg viewBox="0 0 600 420" className="absolute inset-0 h-full w-full overflow-visible" fill="none" stroke="#f5ebdc" strokeLinecap="round" aria-hidden>
            {/* construction lines overshooting the corners */}
            <Stroke d="M30 52 H570" />
            <Stroke d="M30 128 H570" cls="late" />
            <Stroke d="M60 26 V402" />
            <Stroke d="M540 26 V402" cls="late" />
            <Stroke d="M8 382 H592" />
            {/* lintel stitching */}
            {stitches.map((x, i) => (
              <path key={x} d={`M${x} 82 l12 12 M${x + 12} 82 l-12 12`} pathLength={1} className="sketch-line late" strokeWidth=".9" opacity=".7" style={{ animationDelay: `${0.6 + i * 0.04}s` }} />
            ))}
            {/* the two arches */}
            <Stroke d="M100 382 V250 A100 100 0 0 1 300 250 V382" cls="late" />
            <Stroke d="M340 382 V230 A80 80 0 0 1 500 230 V382" cls="later" />
            {/* floor perspective */}
            <path d="M200 382 L120 418 M300 382 L300 418 M400 382 L480 418" pathLength={1} className="sketch-line later" strokeWidth=".6" opacity=".4" />
          </svg>

          {/* the star on the lintel lights up last */}
          <div className="sketch-glow absolute left-1/2 top-[21.4%] -translate-x-1/2 -translate-y-1/2 text-[#ffe9c8] drop-shadow-[0_0_14px_rgba(255,214,160,.9)]">
            <Khatam size={34} />
          </div>
        </div>

        <div className="rise mt-10 text-center [animation-delay:2.4s]">{children}</div>
      </div>
    </section>
  );
}
