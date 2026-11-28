import Link from "next/link";
import { IconChevronLeft } from "./AdminIcons";

export function PageHeader({ title, subtitle, back, actions }: { title: string; subtitle?: React.ReactNode; back?: { href: string; label: string }; actions?: React.ReactNode }) {
  return (
    <div className="mb-8">
      {back && (
        <Link href={back.href} className="no-print mb-3 inline-flex items-center gap-1 text-xs font-medium text-taupe hover:text-ink">
          <IconChevronLeft width={14} height={14} />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-medium leading-tight tracking-[-0.02em] sm:text-[34px]">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-taupe">{subtitle}</p>}
        </div>
        {actions && <div className="no-print flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

/** KPI tile. `accent` = the warm copper highlight card. */
export function Stat({ label, value, hint, change, tone = "default", icon }: { label: string; value: React.ReactNode; hint?: React.ReactNode; change?: number | null; tone?: "default" | "accent" | "warn"; icon?: React.ReactNode }) {
  const accent = tone === "accent";
  return (
    <div className={`relative flex min-w-0 flex-col justify-between rounded-[18px] p-4 sm:rounded-[20px] sm:p-5 ${accent ? "bg-gradient-to-br from-[#c98a5c] via-copper to-[#8a5232] text-white shadow-[0_14px_30px_-14px_rgba(165,103,63,.8)]" : "bg-[#f6f5f2]"}`}>
      <div className="flex items-start justify-between gap-3">
        <p className={`text-[12px] font-medium leading-snug sm:text-[13px] ${accent ? "text-white/85" : "text-ink/70"}`}>{label}</p>
        {icon && <span className={`flex h-8 w-8 items-center justify-center rounded-full ${accent ? "bg-white/20" : "bg-white"} `}>{icon}</span>}
      </div>
      <p className="mt-5 truncate text-[22px] font-semibold tabular-nums leading-none tracking-tight sm:mt-6 sm:text-[28px]">{value}</p>
      <div className={`mt-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[11px] ${accent ? "text-white/80" : "text-taupe"}`}>
        {change != null && <Change value={change} onAccent={accent} />}
        {hint && <span className="truncate">{hint}</span>}
      </div>
      {tone === "warn" && <span className="absolute end-4 top-4 h-2 w-2 rounded-full bg-copper" />}
    </div>
  );
}

/** Small ↑ 7% / ↓ 5% badge. */
export function Change({ value, onAccent }: { value: number; onAccent?: boolean }) {
  const up = value >= 0;
  const cls = onAccent ? "bg-white/20 text-white" : up ? "bg-leaf-soft text-leaf" : "bg-blush text-rose";
  return (
    <span className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold ${cls}`}>
      {up ? "↑" : "↓"} {Math.abs(Math.round(value))}%
    </span>
  );
}

export const ORDER_STATUS: Record<string, { label: string; dot: string }> = {
  new: { label: "Nouvelle", dot: "bg-copper" },
  confirmed: { label: "Confirmée", dot: "bg-sky-500" },
  shipped: { label: "Expédiée", dot: "bg-violet-500" },
  delivered: { label: "Livrée", dot: "bg-leaf" },
  cancelled: { label: "Annulée", dot: "bg-rose" },
};

/** Status with a coloured dot, like "• Completed". */
export function StatusBadge({ status }: { status: string }) {
  const s = ORDER_STATUS[status] ?? ORDER_STATUS.new;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] text-ink/80">
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

export function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "green" | "red" | "amber" }) {
  const cls = {
    neutral: "bg-black/[0.04] text-ink/70 ring-black/10",
    green: "bg-leaf-soft text-leaf ring-leaf/25",
    red: "bg-blush text-rose ring-rose/25",
    amber: "bg-copper/10 text-copper ring-copper/25",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${cls}`}>{children}</span>;
}

export function Empty({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="admin-card flex flex-col items-center px-6 py-16 text-center">
      <p className="text-xl font-medium tracking-tight">{title}</p>
      {text && <p className="mt-2 max-w-sm text-sm text-taupe">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export const mad = (n: number) => `${new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 2 }).format(n)} DH`;
export const dateTime = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" }).format(new Date(iso));
