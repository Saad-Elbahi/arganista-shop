"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useCatalog } from "@/components/CatalogProvider";
import { useCart } from "@/components/cart/CartProvider";
import { Price } from "@/components/Price";
import { CloseIcon, WhatsAppIcon } from "@/components/icons";
import type { Product } from "@/data/products";
import { GuidedBody } from "./GuidedBody";

type Msg = { role: "user" | "assistant"; text: string };

const STORE = "arganista-advisor";
const MAX_MESSAGES = 22; // keep below the server limit (24)

const Sparkle = (p: React.SVGProps<SVGSVGElement>) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" {...p}>
    <path d="M12 3c.5 3.8 2.2 5.5 6 6-3.8.5-5.5 2.2-6 6-.5-3.8-2.2-5.5-6-6 3.8-.5 5.5-2.2 6-6Z" />
    <path d="M18.5 15c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z" />
  </svg>
);
const Send = (p: React.SVGProps<SVGSVGElement>) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** "Conseil beauté" chat: the Arganista AI beauty advisor recommends real catalog products. */
export function AdvisorWidget({ mode = "ai" }: { mode?: "ai" | "guided" }) {
  // falls back to the free guided advisor if the AI service is unavailable (e.g. no credit)
  const [fallback, setFallback] = useState(false);
  const guided = mode === "guided" || fallback;
  const { t: dict, lang } = useI18n();
  const t = dict.advisor;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // keep the conversation for this browser tab
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null");
      if (Array.isArray(saved)) setMsgs(saved); // eslint-disable-line react-hooks/set-state-in-effect -- restore once on mount
    } catch {}
  }, []);
  useEffect(() => {
    if (!busy) sessionStorage.setItem(STORE, JSON.stringify(msgs));
  }, [msgs, busy]);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy || msgs.length >= MAX_MESSAGES) return;
    const history: Msg[] = [...msgs, { role: "user", text: q }];
    setMsgs([...history, { role: "assistant", text: "" }]);
    setInput("");
    setBusy(true);
    setError(false);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: history }),
        signal: ctrl.signal,
      });
      if (res.status === 503 && res.headers.get("x-advisor-fallback") === "guided") {
        setMsgs(msgs);
        setFallback(true);
        return;
      }
      if (!res.ok || !res.body) {
        const msg = (await res.text().catch(() => "")) || t.error;
        setMsgs([...history, { role: "assistant", text: `${msg}\n[[whatsapp]]` }]);
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += dec.decode(value, { stream: true });
        setMsgs([...history, { role: "assistant", text: answer }]);
      }
      if (!answer.trim()) setMsgs([...history, { role: "assistant", text: `${t.error}\n[[whatsapp]]` }]);
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        setError(true);
        setMsgs(history.slice(0, -1)); // let the customer resend
        setInput(q);
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMsgs([]);
    setError(false);
    sessionStorage.removeItem(STORE);
  }

  const atLimit = msgs.length >= MAX_MESSAGES;

  return (
    <>
      {/* launcher, next to the WhatsApp button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`fixed bottom-5 end-20 z-30 flex h-12 items-center gap-2 rounded-full bg-leaf ps-3.5 pe-3.5 text-sm font-medium text-cream shadow-lg transition hover:bg-leaf-dark sm:pe-5 ${open ? "max-sm:hidden" : ""}`}
      >
        <Sparkle className="text-[#e8c79f]" />
        <span className="hidden sm:inline">{t.button}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className="fixed inset-0 z-50 flex flex-col bg-white sm:inset-auto sm:bottom-20 sm:end-5 sm:h-[min(640px,calc(100dvh-7rem))] sm:w-[390px] sm:overflow-hidden sm:rounded-3xl sm:shadow-[0_24px_60px_-20px_rgba(0,0,0,.35)]"
        >
          {/* header */}
          <div className="flex items-center gap-3 bg-leaf px-4 py-3.5 text-cream">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream/15">
              <Sparkle className="text-[#e8c79f]" />
              <span className="absolute bottom-0 end-0 h-2.5 w-2.5 rounded-full bg-[#7bd88f] ring-2 ring-leaf" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-medium">
                {t.name} · {t.title}
              </p>
              <p className="truncate text-xs text-cream/70">{guided ? t.guideStatus : t.status}</p>
            </div>
            {!guided && msgs.length > 0 && (
              <button onClick={reset} className="rounded-full px-2.5 py-1 text-[11px] text-cream/80 hover:bg-cream/10">
                {t.reset}
              </button>
            )}
            <button onClick={() => setOpen(false)} aria-label={t.close} className="rounded-full p-1.5 hover:bg-cream/10">
              <CloseIcon width={20} height={20} />
            </button>
          </div>

          {guided ? (
            <GuidedBody />
          ) : (
          <>
          {/* messages */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#faf7f2] px-4 py-4">
            <Bubble role="assistant">{t.intro}</Bubble>
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {t.chips.map((c) => (
                  <button key={c.label} onClick={() => send(c.text)} className="rounded-full border border-leaf/25 bg-white px-3 py-1.5 text-[13px] text-leaf transition hover:border-leaf hover:bg-leaf hover:text-cream">
                    {c.label}
                  </button>
                ))}
              </div>
            )}
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <Bubble key={i} role="user">{m.text}</Bubble>
              ) : (
                <Answer key={i} text={m.text} typing={busy && i === msgs.length - 1} history={msgs.slice(0, i)} />
              ),
            )}
            {error && <p className="text-center text-xs text-rose">{t.error}</p>}
            {atLimit && !busy && <Answer text={`${t.limit}\n[[whatsapp]]`} typing={false} history={msgs} />}
          </div>

          {/* composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-line bg-white p-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value.slice(0, 1200))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                disabled={atLimit}
                placeholder={t.placeholder}
                className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl bg-[#f4f1ec] px-4 py-3 text-[15px] outline-none placeholder:text-taupe focus:ring-2 focus:ring-leaf/20"
              />
              <button type="submit" disabled={busy || !input.trim() || atLimit} aria-label={t.send} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-leaf text-cream transition hover:bg-leaf-dark disabled:opacity-40">
                <Send className="rtl:-scale-x-100" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10.5px] leading-snug text-taupe">{t.disclaimer}</p>
          </form>
          </>
          )}
        </div>
      )}
    </>
  );
}

export function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  return role === "user" ? (
    <div className="flex justify-end">
      <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-ee-md bg-leaf px-3.5 py-2.5 text-[14.5px] text-cream">{children}</p>
    </div>
  ) : (
    <p className="max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-es-md bg-white px-3.5 py-2.5 text-[14.5px] leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,.05)]">{children}</p>
  );
}

/** **bold** only — the advisor is told not to use other markdown. */
function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}

/** Assistant message: text, product cards for [[p:slug]], WhatsApp button for [[whatsapp]]. */
function Answer({ text, typing, history }: { text: string; typing: boolean; history: Msg[] }) {
  const { t: dict } = useI18n();
  const { bySlug, settings } = useCatalog();
  // hide a tag that is still being streamed ("[[p:hui…")
  const visible = typing ? text.replace(/\[\[[^\]]*$/, "") : text;
  const blocks: ({ kind: "text"; value: string } | { kind: "product"; product: Product } | { kind: "wa" })[] = [];
  const seen = new Set<string>();
  for (const part of visible.split(/(\[\[(?:p:[a-z0-9-]+|whatsapp)\]\])/g)) {
    const m = part.match(/^\[\[p:([a-z0-9-]+)\]\]$/);
    if (m) {
      const p = bySlug(m[1]);
      if (p && !seen.has(p.slug)) {
        seen.add(p.slug);
        blocks.push({ kind: "product", product: p });
      }
    } else if (part === "[[whatsapp]]") {
      if (!seen.has("wa")) blocks.push({ kind: "wa" });
      seen.add("wa");
    } else if (part.trim()) {
      blocks.push({ kind: "text", value: part.trim() });
    }
  }

  if (blocks.length === 0)
    return (
      <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-es-md bg-white px-3.5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,.05)]" aria-label="…">
        {[0, 150, 300].map((d) => (
          <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-taupe/60" style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    );

  const asked = history.filter((m) => m.role === "user").slice(-2).map((m) => `• ${m.text}`).join("\n");
  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`${dict.advisor.waIntro}\n${asked}`)}`;

  return (
    <div className="space-y-2">
      {blocks.map((b, i) =>
        b.kind === "text" ? (
          <Bubble key={i} role="assistant">{rich(b.value)}</Bubble>
        ) : b.kind === "product" ? (
          <ProductCard key={i} product={b.product} />
        ) : (
          <a key={i} href={wa} target="_blank" rel="noreferrer" className="flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-medium text-white hover:bg-[#1fb857]">
            <WhatsAppIcon width={18} height={18} /> {dict.advisor.whatsapp}
          </a>
        ),
      )}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { t: dict, lang, href } = useI18n();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.inStock !== false);
  const min = Math.min(...product.variants.map((v) => v.price));
  return (
    <div className="flex max-w-[92%] items-center gap-3 rounded-2xl bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,.05)] ring-1 ring-black/[0.04]">
      <Link href={href(`/product/${product.slug}`)} className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-sand">
        <Image src={product.images[0]} alt={product.name[lang]} fill sizes="56px" className="object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={href(`/product/${product.slug}`)} className="line-clamp-2 text-[13.5px] font-medium leading-snug hover:underline">
          {product.name[lang]}
        </Link>
        <Price amount={variant?.price ?? min} lang={lang} className="mt-0.5 text-[13px] text-taupe" />
      </div>
      {variant ? (
        <button
          onClick={() => {
            add(product.slug, variant.id, 1, false);
            setAdded(true);
          }}
          className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition ${added ? "bg-leaf-soft text-leaf" : "bg-leaf text-cream hover:bg-leaf-dark"}`}
        >
          {added ? dict.advisor.added : dict.advisor.add}
        </button>
      ) : (
        <span className="shrink-0 text-xs text-rose">{dict.advisor.outOfStock}</span>
      )}
    </div>
  );
}
