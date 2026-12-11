import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/site-config";
import { CheckCircle2, ArrowRight, MapPin } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "About RJL Group" : "Tentang Kami | RJL Group",
    alternates: {
      languages: {
        id: `${SITE_URL}/id/tentang-kami`,
        en: `${SITE_URL}/en/about`,
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tNav = await getTranslations("nav");

  const otherProducts = [
    t("other1"),
    t("other2"),
    t("other3"),
    t("other4"),
    t("other5"),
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
                  {t("storyTitle")}
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.1]">
                {t("title")}
              </h1>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-[15px] text-red-100/85 leading-relaxed">
              {t("storyP2")}
            </p>
          </div>
        </div>
      </section>

      {/* Main Editorial About Us Section (Left text + Right aesthetic collage) */}
      <section className="py-12 sm:py-16 border-b border-[#FECACA]/70">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Company Profile & Production List */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-8 space-y-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed shadow-xs">
                <p>{t("storyP1")}</p>
                <p className="font-semibold text-[#11161C]">{t("storyP2")}</p>

                <div className="pt-3 space-y-2.5 border-t border-[#FEE2E2]">
                  <p className="font-semibold text-[#991B1B]">
                    {t("otherIntro")}
                  </p>
                  <ol className="list-decimal list-inside space-y-1.5 text-[#334155]">
                    {otherProducts.map((item) => (
                      <li key={item} className="pl-1">
                        <span className="font-medium text-[#11161C]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Right: Aesthetic Bento / Asymmetric Photo Collage */}
            <div className="lg:col-span-7 relative">
              <div className="hidden sm:block absolute -inset-3 bg-gradient-to-br from-[#FEE2E2]/80 via-[#FFF5F5] to-transparent rounded-3xl -z-10" />

              <div className="space-y-4">
                {/* Featured Wide Storefront Photo (logo_tempat.png) */}
                <div className="group relative rounded-2xl overflow-hidden border border-[#FECACA]/80 bg-white shadow-[0_20px_45px_-15px_rgba(127,29,29,0.18)] aspect-[16/9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo_tempat.png"
                    alt={t("photoCaption")}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                    <MapPin className="w-3.5 h-3.5 text-red-300 shrink-0" />
                    <span>{t("photoCaption")}</span>
                  </div>
                </div>

                {/* Secondary Balanced Pair */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="group relative rounded-2xl overflow-hidden border border-[#FECACA]/80 bg-white shadow-sm aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/hero/foto2.jpeg"
                      alt="Wearpack FRC RJL"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="group relative rounded-2xl overflow-hidden border border-[#FECACA]/80 bg-white shadow-sm aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/hero/foto3.jpeg"
                      alt="Seragam Safety Lapangan"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Strip & Quality Commitment */}
      <section className="py-12 sm:py-16">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 shadow-2xs"
              >
                <span className="block text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#B91C1C] font-semibold">
                  {t(`cap${n}Label`)}
                </span>
                <span className="block font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#11161C] mt-1.5">
                  {t(`cap${n}Value`)}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xs">
            <div className="space-y-4 max-w-3xl">
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#11161C]">
                {t("qcTitle")}
              </h2>
              <ul className="space-y-3 text-sm text-[#334155]">
                {[t("qc1"), t("qc2"), t("qc3")].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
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
