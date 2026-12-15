import { notFound } from "next/navigation";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { site } from "@/config/site";
import { LogoHero } from "@/components/home/LogoHero";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";

/** "Coming soon" page shown to visitors while the shop is being finished (see MAINTENANCE in src/proxy.ts). */

const T: Record<Locale, { eyebrow: string; title: string; text: string; visit: string; hours: string; whatsapp: string; directions: string; langs: string }> = {
  fr: {
    eyebrow: "Coopérative de femmes · Vallée de l’Ourika",
    title: "Notre boutique en ligne arrive bientôt",
    text: "Nous préparons avec soin notre nouvelle boutique en ligne d’huile d’argan et de soins naturels. En attendant, notre équipe vous répond sur WhatsApp et vous accueille à la boutique.",
    visit: "Notre boutique à Setti Fadma",
    hours: "Ouvert tous les jours, {open} – {close}",
    whatsapp: "Commander sur WhatsApp",
    directions: "Itinéraire",
    langs: "Langue",
  },
  en: {
    eyebrow: "Women’s cooperative · Ourika Valley",
    title: "Our online shop is coming soon",
    text: "We are carefully preparing our new online shop for argan oil and natural skincare. In the meantime, our team answers you on WhatsApp and welcomes you at the shop.",
    visit: "Our shop in Setti Fadma",
    hours: "Open every day, {open} – {close}",
    whatsapp: "Order on WhatsApp",
    directions: "Directions",
    langs: "Language",
  },
  ar: {
    eyebrow: "تعاونية نسائية · وادي أوريكا",
    title: "متجرنا الإلكتروني قريبًا",
    text: "نحضّر بعناية متجرنا الإلكتروني الجديد لزيت الأركان ومنتجات العناية الطبيعية. في انتظار ذلك، يجيبك فريقنا على واتساب ويستقبلك في المتجر.",
    visit: "متجرنا في ستي فاطمة",
    hours: "مفتوح كل يوم، من {open} إلى {close}",
    whatsapp: "اطلبي عبر واتساب",
    directions: "الاتجاهات",
    langs: "اللغة",
  },
};

export default async function MaintenancePage({ params }: PageProps<"/maintenance/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = T[lang];
  const b = site.boutique;
  const fill = (s: string) => s.replace("{open}", b.opens).replace("{close}", b.closes);

  return (
    <main className="min-h-screen bg-parchment text-bark">
      <LogoHero>
        <p className="eyebrow text-leaf">{t.eyebrow}</p>
        <h1 className="display mx-auto mt-4 max-w-2xl text-[34px] sm:text-[46px]">{t.title}</h1>
        <p className="font-ruqaa mt-3 text-3xl text-bark/85" lang="ar" dir="rtl">{b.nameAr}</p>
        <p className="mx-auto mt-6 max-w-lg text-[15px] font-light leading-[1.85] text-bark/80">{t.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-leaf-dark">
            <WhatsAppIcon width={17} height={17} /> {t.whatsapp}
          </a>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-bark/30 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] hover:border-bark hover:bg-bark hover:text-parchment">
            <InstagramIcon width={16} height={16} /> Instagram
          </a>
        </div>
      </LogoHero>

      <section className="bg-bark text-parchment">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="text-sm">
            <p className="eyebrow text-parchment/70">{t.visit}</p>
            <p className="mt-3 text-parchment/90">{site.address}</p>
            <p className="mt-1 text-parchment/70">{fill(t.hours)} · <span dir="ltr">{b.phoneDisplay}</span></p>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`} target="_blank" rel="noreferrer" className="mt-4 inline-block text-[11px] font-semibold uppercase tracking-[0.2em] underline underline-offset-[6px] hover:text-white">
              {t.directions} →
            </a>
          </div>
          <nav className="flex gap-4 text-xs text-parchment/60" aria-label={t.langs}>
            {locales.map((l) => (
              <a key={l} href={`/${l}`} className={l === lang ? "font-semibold text-parchment" : "hover:text-parchment"}>
                {l === "fr" ? "Français" : l === "en" ? "English" : "العربية"}
              </a>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
