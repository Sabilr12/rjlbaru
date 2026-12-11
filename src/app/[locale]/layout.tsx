import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site-config";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageTransition from "@/components/PageTransition";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "RJL Group",
      template: "%s | RJL Group",
    },
    description: isEn
      ? "RJL Group manufactures Flame Retardant Cloth (FRC) coveralls and corporate uniforms in sizes S–5XL in Duri, Riau, Indonesia."
      : "RJL Group memproduksi wearpack/coverall FRC (Flame Retardant Cloth) tahan api dan seragam kerja perusahaan ukuran S–5XL di Duri, Riau.",
    keywords: isEn
      ? [
          "RJL Group",
          "FRC Coverall",
          "Flame Retardant Clothing",
          "Industrial Workwear Indonesia",
          "Safety Coverall Duri Riau",
        ]
      : [
          "RJL Group",
          "RJL Grup",
          "Wearpack FRC",
          "Coverall FRC",
          "Baju Tahan Api",
          "Konveksi Wearpack Duri",
          "Seragam Kerja Migas Riau",
        ],
    openGraph: {
      type: "website",
      locale: isEn ? "en_US" : "id_ID",
      siteName: "RJL Group",
    },
    alternates: {
      languages: {
        id: `${SITE_URL}/id`,
        en: `${SITE_URL}/en`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="min-h-screen flex flex-col text-[#11161C]">
        <SiteHeader />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </div>
    </NextIntlClientProvider>
  );
}
