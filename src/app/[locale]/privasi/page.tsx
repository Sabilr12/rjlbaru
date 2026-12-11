import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE_URL } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "Privacy Policy" : "Kebijakan Privasi",
    alternates: {
      languages: {
        id: `${SITE_URL}/id/privasi`,
        en: `${SITE_URL}/en/privacy`,
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");

  return (
    <div className="bg-gradient-to-b from-[#FFF5F5] via-white to-[#FEF2F2]/70">
      <section className="pt-12 sm:pt-16 pb-10 bg-dark-grid text-white border-b border-[#7F1D1D]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
            {t("title")}
          </h1>
          <p className="text-xs font-[family-name:var(--font-mono)] text-red-100/80">
            {t("updated")}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-8 space-y-4 shadow-xs">
            <p className="text-sm text-[#334155] leading-relaxed">{t("p1")}</p>
            <p className="text-sm text-[#334155] leading-relaxed">{t("p2")}</p>
            <p className="text-sm text-[#334155] leading-relaxed">{t("p3")}</p>
            <p className="text-sm text-[#334155] leading-relaxed">{t("p4")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
