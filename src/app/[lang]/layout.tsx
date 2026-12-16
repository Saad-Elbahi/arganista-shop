import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Aref_Ruqaa, Inter, Cormorant_Garamond, Tajawal } from "next/font/google";
import "../globals.css";
import { hasLocale, localeDir, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/I18nProvider";
import { CartProvider } from "@/components/cart/CartProvider";
import { CatalogProvider } from "@/components/CatalogProvider";
import { getCatalog } from "@/lib/catalog";
import { SITE_URL, alternates } from "@/lib/seo";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Header, SocialRail } from "@/components/Header";
import { Footer, WhatsAppFloat } from "@/components/Footer";
import { AdvisorWidget } from "@/components/advisor/AdvisorWidget";
import { ScrollTopOnLoad } from "@/components/ScrollTopOnLoad";
import { advisorMode } from "@/lib/advisor/config";

const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-cormorant" });
// calligraphic Arabic for the Arabic "Arganista" name
const ruqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ruqaa", preload: false });
const arabic = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-tajawal", preload: false });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: "%s · Arganista" },
    description: t.meta.description,
    icons: { icon: "/images/brand/icon.png", apple: "/images/brand/icon.png" },
    alternates: alternates(lang),
    openGraph: {
      type: "website",
      siteName: "Arganista",
      locale: { fr: "fr_MA", en: "en_US", ar: "ar_MA" }[lang],
      title: t.meta.title,
      description: t.meta.description,
      images: ["/images/ambiance/hero.jpg"],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const { products, settings } = await getCatalog();

  return (
    <html lang={lang} dir={localeDir(lang)} className={`${sans.variable} ${display.variable} ${arabic.variable} ${ruqaa.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <I18nProvider lang={lang} dict={dict}>
          <CatalogProvider products={products} settings={settings}>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <ScrollTopOnLoad />
            <WhatsAppFloat />
            <AdvisorWidget mode={advisorMode()} />
            <SocialRail />
          </CartProvider>
          </CatalogProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
