"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useCatalog } from "@/components/CatalogProvider";
import { WhatsAppIcon } from "@/components/icons";
import { fill } from "@/lib/format";
import { Bubble, ProductCard } from "./AdvisorWidget";
import { QUESTIONS, START, type Option } from "./guide";

const STORE = "arganista-guide";

/** Free advisor: tap-to-answer questions, then real catalog products + a routine tip. No AI, no cost. */
export function GuidedBody() {
  const { t: dict, lang } = useI18n();
  const t = dict.advisor;
  const { bySlug, settings } = useCatalog();
  const [answers, setAnswers] = useState<string[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null");
      if (Array.isArray(saved)) setAnswers(saved); // eslint-disable-line react-hooks/set-state-in-effect -- restore once on mount
    } catch {}
  }, []);
  useEffect(() => {
    sessionStorage.setItem(STORE, JSON.stringify(answers));
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [answers]);

  // replay the answers through the decision tree
  const steps: { question: (typeof QUESTIONS)[string]; chosen?: Option }[] = [];
  let qid: string | undefined = START;
  let end: Option | undefined;
  for (let i = 0; qid; i++) {
    const question: (typeof QUESTIONS)[string] = QUESTIONS[qid];
    const chosen = question.options.find((o) => o.id === answers[i]);
    steps.push({ question, chosen });
    if (!chosen) break;
    if (chosen.next) qid = chosen.next;
    else {
      end = chosen;
      qid = undefined;
    }
  }

  const asked = steps.filter((s) => s.chosen).map((s) => s.chosen!.label[lang]).join(" → ");
  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`${t.waIntro}${asked ? `\n${asked}` : ""}`)}`;
  const waButton = (
    <a href={wa} target="_blank" rel="noreferrer" className="flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-medium text-white hover:bg-[#1fb857]">
      <WhatsAppIcon width={18} height={18} /> {t.whatsapp}
    </a>
  );

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#faf7f2] px-4 py-4">
        <Bubble role="assistant">{t.guideIntro}</Bubble>

        {steps.map(({ question, chosen }, i) => (
          <div key={question.id} className="space-y-3">
            <Bubble role="assistant">{question.text[lang]}</Bubble>
            {chosen ? (
              <Bubble role="user">{chosen.label[lang]}</Bubble>
            ) : (
              <div className="flex flex-wrap gap-2">
                {question.options.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setAnswers([...answers.slice(0, i), o.id])}
                    className="rounded-full border border-leaf/25 bg-white px-3.5 py-2 text-[13.5px] text-leaf transition hover:border-leaf hover:bg-leaf hover:text-cream"
                  >
                    {o.label[lang]}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {end?.result && (
          <div className="space-y-2">
            <Bubble role="assistant">{end.result.intro[lang]}</Bubble>
            {end.result.products.map((slug) => {
              const p = bySlug(slug);
              return p ? <ProductCard key={slug} product={p} /> : null;
            })}
            <Bubble role="assistant">💡 {end.result.tip[lang]}</Bubble>
            <Bubble role="assistant">{fill(t.guideShipping, { free: String(settings.freeShippingFrom) })}</Bubble>
          </div>
        )}

        {end && (
          <div className="space-y-2 pt-1">
            {!end.whatsapp && <p className="text-[13px] text-taupe">{t.askTeam}</p>}
            {waButton}
          </div>
        )}
      </div>

      <div className="border-t border-line bg-white p-3">
        {answers.length > 0 && (
          <button onClick={() => setAnswers([])} className="mb-2 w-full rounded-full bg-[#f4f1ec] py-2.5 text-sm font-medium text-leaf hover:bg-[#ece7df]">
            ↺ {t.restart}
          </button>
        )}
        <p className="text-center text-[10.5px] leading-snug text-taupe">{t.guideDisclaimer}</p>
      </div>
    </div>
  );
}
