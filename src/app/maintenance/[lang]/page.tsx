import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { site } from "@/config/site";
import { Logo } from "@/components/Logo";
import { Khatam, StarDivider } from "@/components/moroccan/Ornaments";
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
    <main className="bg-zellige relative flex min-h-screen items-center justify-center bg-cream px-5 py-14">
      <div className="w-full max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgba(60,40,20,.45)] lg:grid lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col p-8 sm:p-12">
          <Logo className="h-16 self-start" priority />
          <p className="mt-10 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
            <Khatam size={16} /> {t.eyebrow}
          </p>
          <h1 className="mt-4 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[40px]">{t.title}</h1>
          <p className="font-ruqaa mt-3 text-3xl text-copper" lang="ar" dir="rtl">{b.nameAr}</p>
          <StarDivider className="mt-5 justify-start" />
          <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-taupe">{t.text}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white hover:bg-[#1fb857]">
              <WhatsAppIcon width={18} height={18} /> {t.whatsapp}
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium hover:border-leaf hover:text-leaf">
              <InstagramIcon width={18} height={18} /> Instagram
            </a>
          </div>

          <div className="mt-10 rounded-2xl bg-cream p-5 text-sm">
            <p className="font-medium">{t.visit}</p>
            <p className="mt-1 text-taupe">{site.address}</p>
            <p className="mt-1 text-taupe">{fill(t.hours)} · <span dir="ltr">{b.phoneDisplay}</span></p>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`} target="_blank" rel="noreferrer" className="mt-3 inline-block font-medium text-leaf underline underline-offset-4">
              {t.directions} →
            </a>
          </div>

          <nav className="mt-auto flex gap-3 pt-10 text-xs text-taupe" aria-label={t.langs}>
            {locales.map((l) => (
              <a key={l} href={`/${l}`} className={l === lang ? "font-semibold text-ink" : "hover:text-ink"}>
                {l === "fr" ? "Français" : l === "en" ? "English" : "العربية"}
              </a>
            ))}
          </nav>
        </div>

        <div className="relative hidden min-h-[560px] lg:block">
          <Image src="/images/boutique/etageres.jpg" alt={b.name} fill priority sizes="45vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <p className="absolute bottom-8 start-8 text-sm font-medium text-white/90">arganista.ma</p>
        </div>
      </div>
    </main>
  );
}
