"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import {
  IconBell,
  IconBox,
  IconChevronDown,
  IconCog,
  IconDashboard,
  IconDownload,
  IconLogout,
  IconMenu,
  IconPlus,
  IconReceipt,
  IconSearch,
  IconStore,
  IconUsers,
} from "./AdminIcons";

type Props = { role: "owner" | "editor"; name: string | null; email: string; newOrders: number; signOut: () => Promise<void> };
type Item = { href: string; label: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; badge?: number };

/** Admin shell: top pill navigation + slim icon rail (inspired by modern finance dashboards). */
export function AdminNav({ role, name, email, newOrders, signOut }: Props) {
  const path = usePathname();
  const [drawer, setDrawer] = useState(false);
  const items: Item[] = [
    { href: "/admin", label: "Vue d’ensemble", icon: IconDashboard },
    { href: "/admin/orders", label: "Commandes", icon: IconReceipt, badge: newOrders },
    { href: "/admin/products", label: "Produits", icon: IconBox },
    ...(role === "owner" ? [{ href: "/admin/team", label: "Équipe", icon: IconUsers }] : []),
    { href: "/admin/settings", label: "Paramètres", icon: IconCog },
  ];
  const active = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));
  const who = name || email.split("@")[0];

  return (
    <>
      {/* ── top bar ── */}
      <header className="no-print sticky top-0 z-30 bg-[#efeeeb]/85 px-4 pt-4 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-[1400px] items-center gap-3">
          <Link href="/admin" className="flex h-12 items-center rounded-full bg-white px-4 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
            <Logo className="h-10" priority />
          </Link>

          <nav className="mx-auto hidden items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,.04)] md:flex">
            {items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                  active(it.href) ? "bg-ink text-white" : "text-ink/70 hover:bg-[#f3f2ef] hover:text-ink"
                }`}
              >
                {it.label}
                {!!it.badge && (
                  <span className={`rounded-full px-1.5 text-[10px] font-semibold leading-4 ${active(it.href) ? "bg-white text-ink" : "bg-copper text-white"}`}>{it.badge}</span>
                )}
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-2 md:ms-0">
            <div className="hidden items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,.04)] sm:flex">
              <RoundLink href="/admin/orders" title="Rechercher une commande"><IconSearch width={18} height={18} /></RoundLink>
              <RoundLink href="/admin/orders?status=new" title="Nouvelles commandes">
                <IconBell width={18} height={18} />
                {newOrders > 0 && <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-copper ring-2 ring-white" />}
              </RoundLink>
              <RoundLink href="/fr" title="Voir la boutique" external><IconStore width={18} height={18} /></RoundLink>
            </div>
            <UserMenu who={who} email={email} role={role} signOut={signOut} />
            <button onClick={() => setDrawer(true)} className="flex h-12 w-12 items-center justify-center rounded-full bg-white md:hidden" aria-label="Menu">
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      {/* ── slim icon rail: quick actions ── */}
      <aside className="no-print fixed start-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
        <div className="flex flex-col gap-1 rounded-full bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <Link
                key={it.href}
                href={it.href}
                title={it.label}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition ${active(it.href) ? "bg-ink text-white" : "text-ink/60 hover:bg-[#f3f2ef] hover:text-ink"}`}
              >
                <Icon width={18} height={18} />
              </Link>
            );
          })}
        </div>
        <div className="flex flex-col gap-1 rounded-full bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
          <Link href="/admin/products/new" title="Nouveau produit" className="flex h-10 w-10 items-center justify-center rounded-full bg-copper text-white hover:bg-copper/90">
            <IconPlus width={18} height={18} />
          </Link>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- CSV download (route handler) */}
          <a href={"/admin/orders/export"} title="Exporter les commandes (CSV)" className="flex h-10 w-10 items-center justify-center rounded-full text-ink/60 hover:bg-[#f3f2ef] hover:text-ink">
            <IconDownload width={18} height={18} />
          </a>
          <form action={signOut}>
            <button title="Se déconnecter" className="flex h-10 w-10 items-center justify-center rounded-full text-ink/60 hover:bg-[#f3f2ef] hover:text-ink">
              <IconLogout width={18} height={18} />
            </button>
          </form>
        </div>
      </aside>

      {/* ── mobile drawer ── */}
      {drawer && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-3 end-3 flex w-72 flex-col rounded-3xl bg-white p-4 shadow-xl">
            <nav className="flex-1 space-y-1">
              {items.map((it) => {
                const Icon = it.icon;
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    onClick={() => setDrawer(false)}
                    className={`flex items-center gap-3 rounded-full px-4 py-3 text-sm font-medium ${active(it.href) ? "bg-ink text-white" : "text-ink/75 hover:bg-[#f3f2ef]"}`}
                  >
                    <Icon width={18} height={18} />
                    <span className="flex-1">{it.label}</span>
                    {!!it.badge && <span className="rounded-full bg-copper px-2 text-[11px] font-semibold text-white">{it.badge}</span>}
                  </Link>
                );
              })}
              <Link href="/admin/products/new" onClick={() => setDrawer(false)} className="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-medium text-copper hover:bg-copper/10">
                <IconPlus width={18} height={18} /> Nouveau produit
              </Link>
            </nav>
            <form action={signOut}>
              <button className="flex w-full items-center gap-3 rounded-full px-4 py-3 text-sm text-taupe hover:bg-[#f3f2ef]">
                <IconLogout width={18} height={18} /> Se déconnecter
              </button>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}

function RoundLink({ href, title, external, children }: { href: string; title: string; external?: boolean; children: React.ReactNode }) {
  const cls = "relative flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition hover:bg-[#f3f2ef] hover:text-ink";
  return external ? (
    <a href={href} target="_blank" title={title} className={cls}>{children}</a>
  ) : (
    <Link href={href} title={title} className={cls}>{children}</Link>
  );
}

function UserMenu({ who, email, role, signOut }: { who: string; email: string; role: "owner" | "editor"; signOut: () => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} className="flex h-12 items-center gap-2.5 rounded-full bg-white py-1.5 pe-3 ps-1.5 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-copper to-[#c98a5c] text-sm font-semibold text-white">{who.slice(0, 1).toUpperCase()}</span>
        <span className="hidden text-start lg:block">
          <span className="block max-w-36 truncate text-[13px] font-medium leading-4">{who}</span>
          <span className="block max-w-36 truncate text-[11px] leading-4 text-taupe">{email}</span>
        </span>
        <IconChevronDown width={16} height={16} className="hidden text-taupe lg:block" />
      </button>
      {open && (
        <div className="absolute end-0 mt-2 w-60 rounded-2xl bg-white p-2 shadow-[0_12px_40px_-12px_rgba(0,0,0,.25)]">
          <div className="px-3 py-2">
            <p className="truncate text-sm font-medium">{who}</p>
            <p className="truncate text-xs text-taupe">{role === "owner" ? "Accès complet" : "Produits et commandes"}</p>
          </div>
          <Link href="/admin/settings" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-[#f3f2ef]">
            <IconCog width={16} height={16} /> Mon compte
          </Link>
          <form action={signOut}>
            <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose hover:bg-blush">
              <IconLogout width={16} height={16} /> Se déconnecter
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
