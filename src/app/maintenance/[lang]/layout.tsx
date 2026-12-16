import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Aref_Ruqaa, Inter, Cormorant_Garamond, Tajawal } from "next/font/google";
import "../../globals.css";
import { hasLocale, localeDir, locales } from "@/i18n/config";

const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-cormorant" });
const arabic = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-tajawal", preload: false });
const ruqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: ["400"], variable: "--font-ruqaa", preload: false });

export const metadata: Metadata = {
  title: "Arganista — Bientôt en ligne",
  description:
    "Arganista, coopérative de femmes de la vallée de l’Ourika : huile d’argan bio et cosmétiques naturels du Maroc. Notre boutique en ligne arrive bientôt — commandez dès maintenant sur WhatsApp.",
  icons: { icon: "/images/brand/icon.png" },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Standalone layout for the maintenance page (no shop header, cart or chat). */
export default async function MaintenanceLayout({ children, params }: LayoutProps<"/maintenance/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} dir={localeDir(lang)} className={`${sans.variable} ${display.variable} ${arabic.variable} ${ruqaa.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
