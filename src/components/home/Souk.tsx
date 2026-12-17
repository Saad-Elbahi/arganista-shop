import Image from "next/image";
import Link from "next/link";
import type { L, Locale } from "@/i18n/config";
import { categories, type CategoryKey, type Product } from "@/data/products";
import { StarDivider } from "@/components/moroccan/Ornaments";

/**
 * "Le souk d'Arganista": each category is a market stall with a striped awning,
 * a swinging lantern, a kraft price tag and its products standing on a wooden shelf
 * inside an arched niche. Scrolls sideways on phones, like walking down the souk.
 * Styles: .souk-* in globals.css.
 */

const text = {
  eyebrow: { fr: "Bienvenue au souk", en: "Welcome to the souk", ar: "مرحبا بكم في السوق" } as L,
  title: { fr: "Flânez dans notre souk", en: "Stroll through our souk", ar: "تجوّلي في سوقنا" } as L,
  intro: {
    fr: "Comme dans les ruelles de Marrakech, chaque échoppe a ses trésors. Entrez, regardez, sentez… tout est fait main dans la vallée de l’Ourika.",
    en: "Like in the alleys of Marrakech, every stall has its treasures. Step in, look around… everything is handmade in the Ourika Valley.",
    ar: "كما في أزقة مراكش، لكل دكان كنوزه. ادخلي وتفرّجي… كل شيء مصنوع يدويًا في وادي أوريكا.",
  } as L,
  from: { fr: "dès", en: "from", ar: "ابتداءً من" } as L,
  enter: { fr: "Entrer", en: "Step in", ar: "ادخلي" } as L,
  swipe: { fr: "Glissez pour parcourir le souk", en: "Swipe to walk the souk", ar: "اسحبي للتجول في السوق" } as L,
};

// awning colours, one per stall
const awnings: Record<CategoryKey, string> = {
  huiles: "#57724a",
  serums: "#a5673f",
  visage: "#b86b72",
  hammam: "#3f5636",
  cheveux: "#b88a3e",
  terroir: "#4a3a1c",
};

function Lantern() {
  return (
    <svg width="34" height="58" viewBox="0 0 26 44" aria-hidden>
      <path d="M13 0v6" stroke="#8a6424" strokeWidth="1" />
      <path d="M9 6h8l-1 3h-6z" fill="#b88a3e" />
      <path d="M6 12 C6 9 20 9 20 12 L22 30 C22 34 4 34 4 30Z" fill="#b88a3e" />
      <path d="M8 13 C8 11.5 18 11.5 18 13 L19.5 29 C19.5 31.5 6.5 31.5 6.5 29Z" className="souk-flame" fill="#ffd98a" />
      <path d="M13 12v19M9 14l-1 15M17 14l1 15" stroke="#8a6424" strokeWidth=".9" opacity=".75" />
      <path d="M8 34h10l-2 4h-6z" fill="#b88a3e" />
      <circle cx="13" cy="41" r="2" fill="#b88a3e" />
    </svg>
  );
}

export function Souk({ lang, products, categoryLabels }: { lang: Locale; products: Product[]; categoryLabels: Record<CategoryKey, string> }) {
  const stalls = categories
    .map((c) => {
      const items = products.filter((p) => p.category === c.key).slice(0, 3);
      const prices = items.flatMap((p) => p.variants.map((v) => v.price));
      return { key: c.key, items, from: prices.length ? Math.min(...prices) : null };
    })
    .filter((s) => s.items.length > 0);

  return (
    <section className="souk-street relative overflow-hidden py-20">
      <div className="mx-auto max-w-[1400px] px-6 text-center lg:px-16">
        <p className="eyebrow text-leaf">{text.eyebrow[lang]}</p>
        <h2 className="display mt-3 text-[32px] text-bark sm:text-[44px]">{text.title[lang]}</h2>
        <StarDivider className="mt-5" />
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-taupe">{text.intro[lang]}</p>
      </div>

      <ul className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 sm:gap-7 lg:mx-auto lg:grid lg:max-w-[1300px] lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14 lg:overflow-visible lg:px-16">
        {stalls.map((s, i) => (
          <li key={s.key} className="w-[78vw] max-w-[340px] shrink-0 snap-center lg:w-auto lg:max-w-none">
            <Link href={`/${lang}/shop?c=${s.key}`} className="souk-stall group relative block" style={{ ["--awning" as string]: awnings[s.key], animationDelay: `${(i % 3) * 0.12}s` }}>
              {/* striped awning with a scalloped edge */}
              <div className="souk-awning relative z-10 h-14" />
              {/* lantern hanging from the awning */}
              <span className="souk-lantern absolute end-6 top-12 z-20" style={{ animationDelay: `${-i * 0.7}s` }}>
                <Lantern />
              </span>

              {/* the stall: plaster wall, arched niche, wooden shelf */}
              <div className="souk-wall -mt-3 rounded-b-md px-5 pb-5 pt-9">
                <div className="souk-niche arch relative mx-auto aspect-[4/3.6] w-full overflow-hidden">
                  <div className="absolute inset-x-[4%] bottom-[13.5%] top-[10%] flex items-end justify-center -space-x-[4%] rtl:space-x-reverse">
                    {s.items.map((p, k) => (
                      <span
                        key={p.slug}
                        className={`souk-item relative block ${k === 1 || s.items.length === 1 ? "z-10 h-full w-[40%]" : "h-[80%] w-[32%]"}`}
                        style={{ transitionDelay: `${k * 60}ms` }}
                      >
                        <Image src={p.images[0]} alt={p.name[lang]} fill sizes="(min-width: 1024px) 160px, 34vw" className="origin-bottom scale-[1.45] object-contain object-bottom mix-blend-multiply" />
                      </span>
                    ))}
                  </div>
                  <div className="souk-shelf absolute inset-x-[4%] bottom-[10%] h-[7%]" />
                </div>

                {/* counter: name + enter */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="display text-[24px] leading-tight text-bark">{categoryLabels[s.key]}</h3>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-bark/25 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-bark transition group-hover:border-bark group-hover:bg-bark group-hover:text-parchment">
                    {text.enter[lang]}
                    <span aria-hidden className="rtl:-scale-x-100">→</span>
                  </span>
                </div>
              </div>

              {/* kraft price tag on a string */}
              {s.from !== null && (
                <span className="souk-tag absolute start-4 top-[4.6rem] z-20">
                  <span className="block text-[10px] uppercase tracking-[0.14em] opacity-75">{text.from[lang]}</span>
                  <span className="block font-semibold" dir="ltr">{s.from} {lang === "ar" ? "درهم" : "DH"}</span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center text-[11px] uppercase tracking-[0.2em] text-taupe lg:hidden">{text.swipe[lang]} ⟷</p>
    </section>
  );
}
