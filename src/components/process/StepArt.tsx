import type { ProcessStep } from "@/data/process";

/** Small hand-drawn illustrations (leaf green + script brown) for steps that have no real photo yet. */
export function StepArt({ icon }: { icon: ProcessStep["icon"] }) {
  const g = "#57724a";
  const b = "#4a3a1c";
  return (
    <svg viewBox="0 0 160 160" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {icon === "tree" && (
        <>
          <path d="M80 140 V96 M80 112 L62 94 M80 104 L98 88" stroke={b} strokeWidth="3" />
          <path d="M34 84 C30 58 52 40 70 46 C76 30 104 30 110 48 C128 46 136 68 124 82 C120 96 96 100 80 92 C64 100 40 98 34 84 Z" stroke={g} strokeWidth="2.4" fill={g} fillOpacity=".12" />
          {[[58, 66], [76, 58], [96, 64], [110, 74], [68, 80], [90, 80]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.6" fill="#c99a3b" />)}
          <path d="M24 140 H136" stroke={b} strokeWidth="1.6" opacity=".5" />
          {[[50, 136], [104, 137], [116, 134]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="4.5" ry="3" fill="#c99a3b" />)}
        </>
      )}
      {icon === "sun" && (
        <>
          <circle cx="80" cy="56" r="20" stroke="#c99a3b" strokeWidth="2.4" fill="#c99a3b" fillOpacity=".15" />
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <path key={i} d={`M${80 + Math.cos(a) * 28} ${56 + Math.sin(a) * 28} L${80 + Math.cos(a) * 36} ${56 + Math.sin(a) * 36}`} stroke="#c99a3b" strokeWidth="2" />;
          })}
          <path d="M28 124 Q80 110 132 124 L132 132 Q80 120 28 132 Z" stroke={b} strokeWidth="2" fill={b} fillOpacity=".08" />
          {[44, 58, 72, 86, 100, 114].map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? 116 : 119} rx="6" ry="4.2" fill="#b98a3e" opacity=".85" />)}
        </>
      )}
      {icon === "stones" && (
        <>
          <path d="M30 128 C30 110 52 102 80 102 C108 102 130 110 130 128 Z" stroke={b} strokeWidth="2.4" fill={b} fillOpacity=".1" />
          <path d="M62 62 C58 48 70 38 84 40 C98 42 104 54 98 66 C92 76 68 76 62 62 Z" stroke={b} strokeWidth="2.4" fill={b} fillOpacity=".16" transform="rotate(-14 80 58)" />
          <ellipse cx="80" cy="96" rx="9" ry="6" fill="#b98a3e" />
          <path d="M68 84 l-5 -5 M92 84 l5 -5 M80 80 v-6" stroke={g} strokeWidth="2" />
          <ellipse cx="110" cy="120" rx="6" ry="4" fill="#efe1c2" stroke={b} strokeWidth="1.2" />
          <ellipse cx="50" cy="121" rx="6" ry="4" fill="#efe1c2" stroke={b} strokeWidth="1.2" />
        </>
      )}
      {icon === "fire" && (
        <>
          <path d="M40 96 H120 L112 118 H48 Z" stroke={b} strokeWidth="2.4" fill={b} fillOpacity=".1" />
          {[56, 70, 84, 98].map((x) => <ellipse key={x} cx={x + 3} cy="92" rx="6" ry="4" fill="#9c6b33" />)}
          <path d="M66 138 C60 130 66 124 70 120 C72 128 78 128 76 120 C84 126 90 132 84 140 Z" stroke="#c97a2b" strokeWidth="2" fill="#e8a24a" fillOpacity=".35" />
          <path d="M92 138 C88 132 92 128 95 125 C97 131 101 130 100 125 C105 130 107 134 103 140 Z" stroke="#c97a2b" strokeWidth="2" fill="#e8a24a" fillOpacity=".35" />
          <path d="M70 74 C66 66 74 62 70 54 M88 74 C84 66 92 62 88 54" stroke={b} strokeWidth="1.6" opacity=".45" />
        </>
      )}
      {icon === "press" && (
        <>
          <circle cx="80" cy="60" r="30" stroke={b} strokeWidth="2.4" fill={b} fillOpacity=".08" />
          <circle cx="80" cy="60" r="6" stroke={b} strokeWidth="2" />
          <path d="M80 30 V20 M50 60 H38 M110 60 H122" stroke={b} strokeWidth="2" />
          <path d="M80 92 C74 104 72 110 80 116 C88 110 86 104 80 92 Z" fill="#c99a3b" stroke="#a87a26" strokeWidth="1.6" />
          <path d="M56 128 H104 L98 142 H62 Z" stroke={g} strokeWidth="2.2" fill="#c99a3b" fillOpacity=".35" />
        </>
      )}
      {icon === "bottle" && (
        <>
          <rect x="70" y="22" width="20" height="18" rx="6" stroke={b} strokeWidth="2.2" />
          <rect x="66" y="40" width="28" height="10" stroke={b} strokeWidth="2.2" />
          <path d="M58 58 Q58 50 66 50 H94 Q102 50 102 58 V134 Q102 140 96 140 H64 Q58 140 58 134 Z" stroke={b} strokeWidth="2.4" fill="#c99a3b" fillOpacity=".3" />
          <rect x="62" y="82" width="36" height="34" fill="#8a5b34" fillOpacity=".75" />
          <path d="M80 104 C76 98 77 92 83 90 C84 96 83 100 80 104 Z M80 104 C84 100 89 100 91 96" stroke="#f7f1e6" strokeWidth="1.3" />
        </>
      )}
    </svg>
  );
}
