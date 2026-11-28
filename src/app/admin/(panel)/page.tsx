import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { Change, dateTime, mad, ORDER_STATUS, Stat, StatusBadge } from "@/components/admin/ui";
import { IconAlert, IconBox, IconFilter, IconPlus, IconReceipt, IconSearch, IconStar } from "@/components/admin/AdminIcons";

export const metadata: Metadata = { title: "Vue d’ensemble" };
export const instant = false;

type OrderRow = { id: string; number: string; status: string; total: number; created_at: string; customer_name: string; city: string; items: { name: string; label: string | null; qty: number; total: number }[] };

const TZ = "Africa/Casablanca";
const dayKey = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
/** Request-time clock (this page is rendered per request). */
const daysAgo = (n: number) => new Date(Date.now() - n * 864e5);
const pct = (now: number, before: number) => (before > 0 ? ((now - before) / before) * 100 : now > 0 ? 100 : null);
const sum = (list: OrderRow[]) => list.reduce((s, o) => s + Number(o.total), 0);

export default async function Dashboard() {
  const { supabase, staff } = await requireStaff();

  const [ordersRes, productsRes, stockRes] = await Promise.all([
    supabase
      .from("orders")
      .select("id, number, status, total, created_at, customer_name, city, items")
      .gte("created_at", daysAgo(60).toISOString())
      .order("created_at", { ascending: false }),
    supabase.from("products").select("id", { count: "exact", head: true }).eq("active", true),
    supabase.from("product_variants").select("label, product_id, products(id, name)").eq("in_stock", false).limit(6),
  ]);
  const all = (ordersRes.data ?? []) as OrderRow[];
  const cut = daysAgo(30).getTime();
  const orders = all.filter((o) => new Date(o.created_at).getTime() >= cut); // last 30 days
  const before = all.filter((o) => new Date(o.created_at).getTime() < cut && o.status !== "cancelled"); // 30 days before
  const valid = orders.filter((o) => o.status !== "cancelled");

  const today = dayKey(daysAgo(0));
  const yesterday = dayKey(daysAgo(1));
  const todays = valid.filter((o) => dayKey(new Date(o.created_at)) === today);
  const yesterdays = valid.filter((o) => dayKey(new Date(o.created_at)) === yesterday);
  const revenue = sum(valid);
  const avg = valid.length ? Math.round(revenue / valid.length) : 0;
  const avgBefore = before.length ? sum(before) / before.length : 0;
  const delivered = valid.filter((o) => o.status === "delivered");
  const byStatus = (s: string) => orders.filter((o) => o.status === s).length;

  // last 12 days, stacked: delivered (ink) + in progress (copper stripes)
  const days = Array.from({ length: 12 }, (_, i) => {
    const d = daysAgo(11 - i);
    const key = dayKey(d);
    const list = valid.filter((o) => dayKey(new Date(o.created_at)) === key);
    const done = sum(list.filter((o) => o.status === "delivered"));
    return { key, done, open: sum(list) - done, label: new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: TZ }).format(d) };
  });
  const max = Math.max(1, ...days.map((d) => d.done + d.open));
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((f) => Math.round(max * f));

  // best sellers (30 days)
  const top = new Map<string, { name: string; qty: number; total: number }>();
  for (const o of valid)
    for (const it of o.items ?? []) {
      const cur = top.get(it.name) ?? { name: it.name, qty: 0, total: 0 };
      cur.qty += it.qty;
      cur.total += Number(it.total);
      top.set(it.name, cur);
    }
  const best = [...top.values()].sort((a, b) => b.qty - a.qty).slice(0, 4);
  const outOfStock = (stockRes.data ?? []) as unknown as { label: string | null; products: { id: string; name: { fr: string } } | null }[];

  const first = staff.name?.trim().split(/\s+/)[0] || staff.email.split("@")[0];
  const hello = first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
  const deliveredRate = valid.length ? Math.round((delivered.length / valid.length) * 100) : 0;

  return (
    <>
      <div className="mb-6">
        <h1 className="text-[28px] font-medium leading-tight tracking-[-0.02em] sm:text-[34px]">Bonjour, {hello}</h1>
        <p className="mt-1 text-sm text-taupe">Suivez les commandes, les ventes et le stock de la boutique Arganista.</p>
      </div>

      {/* ── row 1 ── */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-[1fr_1.15fr_1.25fr] [&>*]:min-w-0">
        {/* revenue + order pipeline */}
        <section className="admin-card flex flex-col p-5">
          <div className="flex items-start justify-between">
            <p className="text-sm font-medium text-ink/70">Chiffre d’affaires · 30 jours</p>
            <span className="rounded-full bg-[#f3f2ef] px-2.5 py-1 text-[11px] font-medium text-ink/70">DH</span>
          </div>
          <p className="mt-2 text-[30px] font-semibold tabular-nums tracking-tight sm:text-[34px]">{mad(revenue)}</p>
          <div className="mt-1 flex items-center gap-2 text-[11px] text-taupe">
            {pct(revenue, sum(before)) != null && <Change value={pct(revenue, sum(before))!} />}
            <span>par rapport aux 30 jours précédents</span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Link href="/admin/orders" className="admin-btn-primary justify-center py-3">
              <IconReceipt width={16} height={16} /> Commandes
            </Link>
            <Link href="/admin/products/new" className="admin-btn justify-center py-3">
              <IconPlus width={16} height={16} /> Produit
            </Link>
          </div>
          <div className="admin-tile mt-5 p-3">
            <p className="px-1 text-xs text-taupe">
              Suivi des commandes <span className="text-ink/40">|</span> {orders.length} sur 30 jours
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["new", "confirmed", "shipped"] as const).map((s) => (
                <Link key={s} href={`/admin/orders?status=${s}`} className="rounded-xl bg-white p-3 transition hover:shadow-sm">
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-ink/70">
                    <span className={`h-1.5 w-1.5 rounded-full ${ORDER_STATUS[s].dot}`} />
                    {ORDER_STATUS[s].label}s
                  </span>
                  <span className="mt-1 block text-xl font-semibold tabular-nums">{byStatus(s)}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4 KPI tiles, first one highlighted */}
        <section className="admin-card grid grid-cols-2 gap-2 p-2 sm:gap-3 sm:p-3">
          <Stat
            tone="accent"
            label="Ventes aujourd’hui"
            value={mad(sum(todays))}
            change={pct(sum(todays), sum(yesterdays))}
            hint={`${todays.length} commande${todays.length > 1 ? "s" : ""}`}
            icon={<IconReceipt width={16} height={16} />}
          />
          <Stat
            tone={byStatus("new") ? "warn" : "default"}
            label="À traiter"
            value={byStatus("new")}
            hint={byStatus("new") ? "nouvelles commandes" : "tout est à jour"}
            icon={<IconAlert width={16} height={16} />}
          />
          <Stat label="Panier moyen" value={mad(avg)} change={pct(avg, avgBefore)} hint="ce mois" icon={<IconStar width={16} height={16} />} />
          <Stat label="Produits en ligne" value={productsRes.count ?? 0} hint={outOfStock.length ? `${outOfStock.length} en rupture` : "tout en stock"} icon={<IconBox width={16} height={16} />} />
        </section>

        {/* sales chart */}
        <section className="admin-card p-5 md:col-span-2 xl:col-span-1">
          <h2 className="text-lg font-medium tracking-tight">Ventes</h2>
          <p className="text-xs text-taupe">Montant des commandes sur les 12 derniers jours</p>
          <div className="admin-tile mt-4 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">Livrées et en cours</span>
              <span className="flex items-center gap-3 text-taupe">
                <span className="flex items-center gap-1"><span className="bg-stripes-copper h-2.5 w-2.5 rounded-sm" /> En cours</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-ink" /> Livrées</span>
              </span>
            </div>
            <div className="mt-4 flex h-44 gap-2">
              <div className="flex flex-col justify-between pb-5 text-end text-[10px] tabular-nums text-taupe">
                {ticks.map((t, i) => (
                  <span key={i}>{t >= 1000 ? `${Math.round(t / 100) / 10}k` : t}</span>
                ))}
              </div>
              <div className="flex flex-1 items-end gap-1.5">
                {days.map((d) => {
                  const total = d.done + d.open;
                  return (
                    <div key={d.key} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <div className="relative flex w-full max-w-7 flex-1 flex-col justify-end">
                        <span className="pointer-events-none absolute -top-7 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-[11px] text-white group-hover:block">{mad(total)}</span>
                        {total === 0 ? (
                          <div className="h-1 rounded-full bg-black/10" />
                        ) : (
                          <>
                            {d.open > 0 && <div className="bg-stripes-copper rounded-t-md" style={{ height: `${(d.open / max) * 100}%` }} />}
                            {d.done > 0 && <div className={`bg-ink ${d.open > 0 ? "rounded-b-md mt-0.5 rounded-t-sm" : "rounded-md"}`} style={{ height: `${(d.done / max) * 100}%` }} />}
                          </>
                        )}
                      </div>
                      <span className={`text-[10px] ${d.key === today ? "font-semibold text-ink" : "text-taupe"}`}>{d.label.split(" ")[0]}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── row 2 ── */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 xl:grid-cols-[1fr_2.4fr] [&>*]:min-w-0">
        <div className="space-y-5">
          {/* delivery progress */}
          <section className="admin-card p-5">
            <h2 className="font-medium">Commandes livrées</h2>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#f1f0ed]">
              <div className="h-full rounded-full bg-gradient-to-r from-copper to-[#c98a5c]" style={{ width: `${deliveredRate}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs">
              <span>
                <strong className="font-semibold">{delivered.length}</strong> <span className="text-taupe">livrées ({deliveredRate} %)</span>
              </span>
              <span className="font-medium">{valid.length}</span>
            </div>
          </section>

          {/* best sellers + stock */}
          <section className="admin-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Meilleures ventes</h2>
              <Link href="/admin/products" className="rounded-full bg-[#f3f2ef] px-3 py-1 text-xs font-medium hover:bg-[#e8e6e2]">Produits</Link>
            </div>
            {best.length === 0 ? (
              <p className="mt-4 text-sm text-taupe">Pas encore de ventes sur la période.</p>
            ) : (
              <ol className="mt-4 space-y-2">
                {best.map((b, i) => (
                  <li key={b.name} className={`flex items-center gap-3 rounded-2xl p-3 ${i === 0 ? "bg-ink text-white" : "bg-[#f6f5f2]"}`}>
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${i === 0 ? "bg-copper" : "bg-white"}`}>{i + 1}</span>
                    <span className="min-w-0 flex-1 truncate text-sm">{b.name}</span>
                    <span className={`text-xs tabular-nums ${i === 0 ? "text-white/70" : "text-taupe"}`}>{b.qty} vendus</span>
                  </li>
                ))}
              </ol>
            )}
            {outOfStock.length > 0 && (
              <div className="mt-4 rounded-2xl bg-blush/60 p-3">
                <h3 className="flex items-center gap-2 text-xs font-semibold text-rose">
                  <IconAlert width={14} height={14} /> En rupture
                </h3>
                <ul className="mt-2 space-y-1">
                  {outOfStock.map((v, i) => (
                    <li key={i} className="truncate text-sm">
                      <Link href={`/admin/products/${v.products?.id}`} className="hover:underline">
                        {v.products?.name.fr} {v.label && <span className="text-taupe">· {v.label}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>

        {/* recent orders */}
        <section className="admin-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-medium tracking-tight">Dernières commandes</h2>
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <form action="/admin/orders" className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line px-3 py-2 sm:flex-none">
                <IconSearch width={16} height={16} className="shrink-0 text-taupe" />
                <input name="q" placeholder="Rechercher" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-taupe sm:w-36" />
              </form>
              <Link href="/admin/orders" className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:bg-[#f6f5f2]">
                Filtrer <IconFilter width={16} height={16} />
              </Link>
            </div>
          </div>
          {orders.length === 0 ? (
            <div className="admin-tile mt-4 px-6 py-14 text-center">
              <p className="font-medium">Aucune commande pour l’instant</p>
              <p className="mt-1 text-sm text-taupe">Les commandes passées sur la boutique apparaîtront ici en temps réel.</p>
            </div>
          ) : (
            <ul className="mt-4 space-y-2 sm:hidden">
              {orders.slice(0, 7).map((o) => (
                <li key={o.id}>
                  <Link href={`/admin/orders/${o.id}`} className="flex items-center gap-3 rounded-2xl bg-[#f6f5f2] p-3 active:bg-[#efeeeb]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold">{o.customer_name.slice(0, 1).toUpperCase()}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium">{o.customer_name}</span>
                        <span className="shrink-0 text-sm font-semibold tabular-nums">{mad(Number(o.total))}</span>
                      </span>
                      <span className="mt-0.5 flex items-center justify-between gap-2 text-xs text-taupe">
                        <span className="truncate">{o.number} · {o.city}</span>
                        <StatusBadge status={o.status} />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {orders.length > 0 && (
            <div className="mt-4 hidden overflow-x-auto sm:block">
              <table className="admin-table w-full min-w-[640px] text-sm">
                <thead>
                  <tr>
                    <th className="admin-th">N° commande</th>
                    <th className="admin-th">Client</th>
                    <th className="admin-th">Montant</th>
                    <th className="admin-th">Statut</th>
                    <th className="admin-th">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60">
                  {orders.slice(0, 7).map((o) => (
                    <tr key={o.id} className="hover:bg-[#f9f8f6]">
                      <td className="admin-td font-medium">
                        <Link href={`/admin/orders/${o.id}`} className="hover:text-copper">{o.number}</Link>
                      </td>
                      <td className="admin-td">
                        <span className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f3f2ef] text-[11px] font-semibold">{o.customer_name.slice(0, 1).toUpperCase()}</span>
                          <span className="truncate">
                            {o.customer_name} <span className="text-taupe">· {o.city}</span>
                          </span>
                        </span>
                      </td>
                      <td className="admin-td font-medium tabular-nums">{mad(Number(o.total))}</td>
                      <td className="admin-td"><StatusBadge status={o.status} /></td>
                      <td className="admin-td whitespace-nowrap text-taupe">{dateTime(o.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
