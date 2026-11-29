import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getCatalog } from "@/lib/catalog";
import { site as config } from "@/config/site";
import { fill } from "@/lib/format";
import { SITE_URL, alternates, jsonLd } from "@/lib/seo";
import { BoutiqueGallery } from "@/components/boutique/BoutiqueGallery";
import { BoutiqueCard, directionsUrl } from "@/components/boutique/BoutiqueSection";
import { Khatam, StarDivider } from "@/components/moroccan/Ornaments";

/** Local landing page for the physical shop (Google Maps / local search). */

const b = config.boutique;

export async function generateMetadata({ params }: PageProps<"/[lang]/boutique-ourika">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).store;
  return {
    title: t.metaTitle,
    description: fill(t.metaDescription, { open: b.opens, close: b.closes }),
    alternates: alternates(lang, "/boutique-ourika"),
    openGraph: { title: t.metaTitle, images: [b.photos[0]] },
  };
}

export default async function StorePage({ params }: PageProps<"/[lang]/boutique-ourika">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.store;
  const { settings } = await getCatalog();
  const url = `${SITE_URL}/${lang}/boutique-ourika`;
  const embed = `https://www.google.com/maps?q=${b.lat},${b.lng}&z=12&hl=${lang}&output=embed`;

  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Store", "HealthAndBeautyBusiness"],
        "@id": `${SITE_URL}/#store`,
        name: b.name,
        alternateName: [b.nameAr, b.mapsName],
        url,
        description: fill(t.metaDescription, { open: b.opens, close: b.closes }),
        image: b.photos.map((p) => `${SITE_URL}${p}`),
        telephone: `+212${b.phone.slice(1)}`,
        priceRange: "DH",
        paymentAccepted: "Cash",
        address: { "@type": "PostalAddress", streetAddress: "Village Aghbalou, Setti Fadma", addressLocality: "Ourika", addressRegion: "Marrakech-Safi", postalCode: "42450", addressCountry: "MA" },
        geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
        hasMap: b.mapsUrl,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: b.opens,
          closes: b.closes,
        },
        parentOrganization: { "@id": `${SITE_URL}/#org` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Arganista", item: `${SITE_URL}/${lang}` },
          { "@type": "ListItem", position: 2, name: t.navLabel, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

      {/* hero */}
      <section className="bg-zellige bg-cream">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-16 lg:py-20">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
              <Khatam size={16} /> {t.eyebrow}
            </p>
            <h1 className="mt-4 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[46px]">{t.title}</h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-taupe">{t.lead}</p>
            <a href={b.mapsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm hover:underline">
              <span className="text-[#d39a2a]" aria-hidden>★★★★★</span>
              {fill(t.rating, { rating: b.googleRating.toFixed(1).replace(".", ","), count: String(b.googleReviews) })}
              <span className="text-leaf">· {t.reviewsCta}</span>
            </a>
            <a href={b.reviewUrl} target="_blank" rel="noreferrer" className="ms-3 text-sm font-medium text-leaf underline underline-offset-4">
              ★ {d.contact.leaveReview}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn-primary px-7">{d.contact.directions}</a>
              <a href={`tel:+212${b.phone.slice(1)}`} className="btn-outline px-7">{d.contact.call} · <span dir="ltr">{b.phoneDisplay}</span></a>
            </div>
          </div>
          <div className="arch mx-auto w-full max-w-md border border-copper/45 p-1.5">
            <div className="arch relative aspect-[4/5] overflow-hidden">
              <Image src={b.photos[0]} alt={`${b.name} — ${t.title}`} fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* what you'll find */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-16">
        <div className="text-center">
          <h2 className="h-section">{t.findTitle}</h2>
          <StarDivider className="mt-5" />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.find.map((f) => (
            <div key={f.title} className="rounded-2xl bg-cream p-6">
              <Khatam size={22} className="text-copper" />
              <h3 className="mt-3 text-[17px] font-medium">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-taupe">{f.text}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-copper/25 p-6 text-center">
          <h3 className="text-[17px] font-medium">{t.adviceTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-taupe">{t.adviceText}</p>
        </div>
      </section>

      {/* visit details + map */}
      <section className="mx-auto grid max-w-[1400px] gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,400px)_1fr] lg:px-16">
        <BoutiqueCard lang={lang} address={settings.address} />
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl bg-cream p-6 sm:p-8">
            <h2 className="text-xl font-medium">{t.howTitle}</h2>
            <ol className="mt-4 space-y-3 text-[15px] leading-relaxed">
              {t.how.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-leaf text-xs font-semibold text-cream">{i + 1}</span>
                  <span>{fill(step, { plus: b.plusCode })}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm">
              <strong>{t.hoursTitle} :</strong> {fill(t.hoursValue, { open: b.opens, close: b.closes })}
            </p>
          </div>
          <iframe title={b.name} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[360px] w-full flex-1 rounded-2xl border-0" />
        </div>
      </section>

      {/* gallery */}
      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-16">
        <div className="mb-10 text-center">
          <h2 className="h-section">{t.gallery}</h2>
          <StarDivider className="mt-5" />
        </div>
        <BoutiqueGallery photos={b.photos} alt={`${b.name} — ${t.title}`} layout="grid" />
      </section>

      {/* can't come */}
      <section className="mx-auto max-w-[1400px] px-4 pb-20 sm:px-6 lg:px-16">
        <div className="flex flex-col items-center gap-4 rounded-3xl bg-leaf px-6 py-12 text-center text-cream">
          <h2 className="text-2xl font-medium">{t.farTitle}</h2>
          <p className="max-w-lg text-cream/80">{t.farText}</p>
          <Link href={`/${lang}/shop`} className="mt-2 rounded-full bg-cream px-7 py-3 text-sm font-medium text-leaf hover:bg-white">{t.farCta}</Link>
        </div>
      </section>
    </>
  );
}
