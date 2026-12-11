import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/site-config";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Globe,
  ShieldCheck,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "FRC Standards & Materials" : "Standar Keselamatan & Bahan FRC",
    alternates: {
      languages: {
        id: `${SITE_URL}/id/standar-bahan`,
        en: `${SITE_URL}/en/standards-materials`,
      },
    },
  };
}

export default async function StandardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("standards");
  const tNav = await getTranslations("nav");

  const nationalStandards = [
    { code: t("nat1Code"), title: t("nat1Title"), desc: t("nat1Desc") },
    { code: t("nat2Code"), title: t("nat2Title"), desc: t("nat2Desc") },
    { code: t("nat3Code"), title: t("nat3Title"), desc: t("nat3Desc") },
  ];

  const internationalStandards = [
    { code: "NFPA 2112", desc: t("intl1Desc") },
    { code: "EN ISO 11612", desc: t("intl2Desc") },
    { code: "ASTM F1506", desc: t("intl3Desc") },
    { code: "ANSI/ISEA 107 · EN ISO 20471", desc: t("intl4Desc") },
  ];

  return (
    <div className="bg-gradient-to-b from-[#FFF5F5] via-white to-[#FEF2F2]/70">
      {/* Editorial Crimson Header */}
      <section className="pt-12 sm:pt-16 pb-10 sm:pb-12 bg-dark-grid text-white border-b border-[#7F1D1D]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[1.5px] bg-[#FCA5A5]" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FCA5A5]">
                  {t("eyebrow")}
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.12]">
                {t("title")}
              </h1>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-[15px] text-red-100/85 leading-relaxed">
              {t("subtitle")}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* What is FRC */}
          <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-8 h-8 rounded-xl bg-red-grad text-white flex items-center justify-center shrink-0">
                <Flame className="w-4 h-4" />
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#11161C]">
                {t("whatIsFrcTitle")}
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-4xl">
              {t("whatIsFrcDesc")}
            </p>
          </div>

          {/* Comparison Table */}
          <div className="rounded-2xl border border-[#FECACA]/80 bg-white overflow-hidden shadow-xs">
            <div className="px-6 py-4 bg-red-grad text-white">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold">
                {t("comparisonTitle")}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FFF5F5] border-b border-[#FECACA]/70 text-xs font-[family-name:var(--font-mono)] uppercase text-[#991B1B]">
                    <th className="px-5 py-3.5">{t("colAspect")}</th>
                    <th className="px-5 py-3.5 text-[#B91C1C] font-bold">{t("colFrc")}</th>
                    <th className="px-5 py-3.5 text-[#52606D]">{t("colDrill")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FEE2E2]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <tr key={n} className="hover:bg-[#FFF5F5]/40 transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-[#11161C]">
                        {t(`cmp${n}Aspect`)}
                      </td>
                      <td className="px-5 py-3.5 text-[#11161C] bg-[#FFF5F5]/55">
                        {t(`cmp${n}Frc`)}
                      </td>
                      <td className="px-5 py-3.5 text-[#52606D]">
                        {t(`cmp${n}Drill`)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* National & International Standards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* National Standards */}
            <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
              <div className="flex items-center gap-3 pb-4 border-b border-[#FEE2E2]">
                <span className="w-9 h-9 rounded-xl bg-red-grad text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#11161C]">
                  {t("nationalTitle")}
                </h2>
              </div>

              <div className="divide-y divide-[#FEE2E2]">
                {nationalStandards.map((std) => (
                  <div key={std.code} className="py-4 first:pt-0 last:pb-0">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#B91C1C]">
                      {std.code}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] font-bold text-sm sm:text-base text-[#11161C] mt-1">
                      {std.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52606D] mt-1 leading-relaxed">
                      {std.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* International Standards */}
            <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
              <div className="flex items-center gap-3 pb-4 border-b border-[#FEE2E2]">
                <span className="w-9 h-9 rounded-xl bg-red-grad text-white flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#11161C]">
                  {t("standardsRefTitle")}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {internationalStandards.map((std) => (
                  <div
                    key={std.code}
                    className="rounded-xl border border-[#FECACA]/70 bg-[#FFF5F5]/45 p-4"
                  >
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#B91C1C]">
                      {std.code}
                    </span>
                    <p className="text-xs text-[#52606D] mt-1.5 leading-relaxed">
                      {std.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Care Guidelines (NFPA 2113) */}
          <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xs">
            <div className="space-y-4 max-w-4xl">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#11161C]">
                {t("careTitle")}
              </h2>
              <ul className="space-y-3 text-sm text-[#334155]">
                {[t("care1"), t("care2"), t("care3"), t("care4")].map(
                  (item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <Link
              href="/produk"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-red-grad hover:opacity-95 text-white text-sm font-semibold shrink-0 self-start lg:self-center shadow-sm transition-opacity"
            >
              {tNav("products")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
