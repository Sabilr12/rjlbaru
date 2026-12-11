import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import {
  getHeroSlides,
  getPublishedCategories,
} from "@/lib/catalog";
import {
  SITE_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  WORKSHOP_ADDRESS,
  WORKSHOP_LAT,
  WORKSHOP_LNG,
  buildWhatsAppUrl,
  getSocialLinks,
} from "@/lib/site-config";
import HeroSlider from "@/components/HeroSlider";
import FeaturedCategoryCarousel from "@/components/FeaturedCategoryCarousel";
import ScrollReveal from "@/components/ScrollReveal";
import { SocialIcon } from "@/components/SocialIcons";
import {
  ArrowRight,
  ClipboardCheck,
  FileCheck2,
  Factory,
  ShieldCheck,
  Truck,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as AppLocale;
  setRequestLocale(locale);

  const t = await getTranslations();
  const [categories, heroSlides] = await Promise.all([
    getPublishedCategories(locale),
    getHeroSlides(),
  ]);
  const homeCategories = categories.filter((c) => c.showOnHome);

  const socialLinks = getSocialLinks();
  const waHeroUrl = buildWhatsAppUrl(
    locale === "en"
      ? "Hello RJL Konveksi, I would like to consult regarding FRC coveralls / corporate uniforms."
      : "Halo RJL Konveksi, saya ingin konsultasi pengadaan wearpack FRC / seragam kerja."
  );

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "RJL Group",
    alternateName: [
      "RJL Grup",
      "PT. Rumah Jahit Lestari",
      "CV. RJL Mulya Berkarya",
    ],
    url: SITE_URL,
    telephone: CONTACT_PHONE_TEL,
    email: CONTACT_EMAIL,
    image: `${SITE_URL}/logo_baru.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: WORKSHOP_ADDRESS,
      addressLocality: "Duri, Mandau",
      addressRegion: "Riau",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: Number(WORKSHOP_LAT),
      longitude: Number(WORKSHOP_LNG),
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    ...(socialLinks.length > 0
      ? { sameAs: socialLinks.map((s) => s.url) }
      : {}),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      {/* HERO: slider foto full-bleed */}
      <section className="border-b border-[#7F1D1D] bg-[#1F2937] text-white">
        <HeroSlider slides={heroSlides}>
          <div className="space-y-4">
            <ShieldCheck className="w-8 h-8 text-white/95 stroke-[1.75]" />

            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.15] text-white max-w-[560px]">
              {t("hero.title")}
            </h1>

            <p className="text-sm sm:text-[15px] text-white/90 font-normal leading-relaxed max-w-[480px]">
              {t("hero.subtitle")}
            </p>

            <div className="pt-2">
              <Link
                href="/produk"
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-medium shadow-sm transition-colors"
              >
                {t("hero.ctaCatalog")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </HeroSlider>

        {/* Spec bar */}
        <div className="bg-gradient-to-r from-[#7F1D1D] via-[#B91C1C] to-[#DC2626] border-t border-white/10">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-5 grid grid-cols-3 gap-2.5 sm:gap-4">
            {[
              [t("hero.stat1Label"), t("hero.stat1Value")],
              [t("hero.stat2Label"), t("hero.stat2Value")],
              [t("hero.stat3Label"), t("hero.stat3Value")],
            ].map(([label, value], idx) => (
              <ScrollReveal key={label} direction="up" delayMs={idx * 80}>
                <span className="block text-[10px] sm:text-[11px] font-[family-name:var(--font-mono)] uppercase text-red-100 truncate">
                  {label}
                </span>
                <span className="block font-[family-name:var(--font-display)] text-sm sm:text-xl font-bold text-white mt-0.5">
                  {value}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CORE ADVANTAGES */}
      <section className="py-16 sm:py-20 border-b border-[#FECACA] bg-gradient-to-b from-[#FFF5F5] via-white to-[#FEF2F2] overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal direction="up">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-[1.5px] bg-[#B91C1C]" />
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
                    {t("home.advantagesEyebrow")}
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#11161C] tracking-tight leading-[1.15]">
                  {t("home.advantagesTitle")}
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#52606D] max-w-md leading-relaxed">
                {t("home.advantagesSubtitle")}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#FECACA]/75 border border-[#FECACA] shadow-sm">
            {[
              {
                code: t("home.adv1Code"),
                tag: t("home.adv1Tag"),
                title: t("home.adv1Title"),
                desc: t("home.adv1Desc"),
                footLeft: t("home.adv1FootLeft"),
                footRight: t("home.adv1FootRight"),
                highlightFootRight: true,
              },
              {
                code: t("home.adv2Code"),
                tag: t("home.adv2Tag"),
                title: t("home.adv2Title"),
                desc: t("home.adv2Desc"),
                footLeft: t("home.adv2FootLeft"),
                footRight: t("home.adv2FootRight"),
                highlightFootRight: false,
              },
              {
                code: t("home.adv3Code"),
                tag: t("home.adv3Tag"),
                title: t("home.adv3Title"),
                desc: t("home.adv3Desc"),
                footLeft: t("home.adv3FootLeft"),
                footRight: t("home.adv3FootRight"),
                highlightFootRight: false,
              },
              {
                code: t("home.adv4Code"),
                tag: t("home.adv4Tag"),
                title: t("home.adv4Title"),
                desc: t("home.adv4Desc"),
                footLeft: t("home.adv4FootLeft"),
                footRight: t("home.adv4FootRight"),
                highlightFootRight: false,
              },
            ].map((item, idx) => (
              <div
                key={item.code}
                className="bg-white hover:bg-gradient-to-br hover:from-white hover:to-[#FFF5F5] transition-colors p-7 sm:p-10"
              >
                <ScrollReveal
                  direction="up"
                  delayMs={idx * 90}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                        {item.code}
                      </span>
                      <span className="text-xs text-[#64748B]">{item.tag}</span>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] font-bold text-lg sm:text-xl text-[#11161C] tracking-tight">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#52606D] mt-3 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#FEE2E2] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#11161C]">
                      {item.footLeft}
                    </span>
                    <span
                      className={
                        item.highlightFootRight
                          ? "font-semibold text-[#B91C1C]"
                          : "text-[#64748B]"
                      }
                    >
                      {item.footRight}
                    </span>
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 sm:py-20 border-b border-[#991B1B] bg-dark-grid text-white overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left column: Sticky editorial header + CTA */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <ScrollReveal direction="left">
                <span className="block w-8 h-[2px] bg-[#FCA5A5] mb-5" />
                <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-[34px] font-bold text-white tracking-tight leading-[1.12]">
                  {t("home.categoriesTitle")}
                </h2>
                <p className="text-sm text-red-100/85 mt-3 leading-relaxed max-w-xs">
                  {t("home.categoriesSubtitle")}
                </p>

                <div className="border-t border-white/15 my-6 max-w-xs" />

                <Link
                  href="/produk"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-white hover:bg-red-50 text-[#991B1B] text-xs sm:text-sm font-bold shadow-sm transition-colors"
                >
                  {t("home.viewAllProducts")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </ScrollReveal>
            </div>

            {/* Right column: Numbered architectural category list */}
            <div className="lg:col-span-8 divide-y divide-white/15">
              {homeCategories.map((cat, idx) => (
                <ScrollReveal
                  key={cat.id}
                  direction="up"
                  delayMs={idx * 90}
                  className="py-7 first:pt-0 last:pb-0"
                >
                  <Link
                    href={{ pathname: "/produk", query: { category: cat.slug } }}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                  >
                    <div className="flex items-start gap-6 sm:gap-10 flex-1">
                      <span
                        className={`font-[family-name:var(--font-mono)] text-xs font-semibold pt-1.5 shrink-0 ${
                          idx === 0 || cat.productCount > 0
                            ? "text-[#FCA5A5]"
                            : "text-red-200/60"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="space-y-2">
                        <span
                          className={`inline-block font-[family-name:var(--font-mono)] text-[11px] px-2.5 py-0.5 border ${
                            cat.productCount > 0
                              ? "bg-white/15 text-white border-white/30"
                              : "bg-black/20 text-red-100/75 border-white/15"
                          }`}
                        >
                          {cat.productCount}{" "}
                          {locale === "en" ? "items" : "produk"}
                        </span>

                        <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-[22px] font-bold text-white group-hover:text-[#FECACA] transition-colors">
                          {cat.name}
                        </h3>

                        <p className="text-sm text-red-100/80 leading-relaxed max-w-lg">
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-3 shrink-0 self-start sm:self-center">
                      <span className="text-xs sm:text-sm font-semibold text-white/90 group-hover:text-white transition-colors">
                        {t("products.viewDetail")}
                      </span>
                      <span className="w-9 h-9 rounded-full border border-white/25 group-hover:border-white group-hover:bg-white group-hover:text-[#991B1B] flex items-center justify-center text-white/85 transition-all">
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES SHOWCASE */}
      {homeCategories.length > 0 && (
        <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-[#FFF5F5]/60 to-white border-b border-[#FECACA] overflow-hidden">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
            <ScrollReveal direction="up">
              <FeaturedCategoryCarousel
                categories={homeCategories}
                eyebrow={t("products.eyebrow")}
                title={t("home.featuredTitle")}
                subtitle={t("home.featuredSubtitle")}
                ctaLabel={locale === "en" ? "View Products" : "Lihat Produk"}
                itemsUnit={locale === "en" ? "Products" : "Produk"}
              />
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ORDERING WORKFLOW */}
      <section className="py-16 sm:py-20 border-b border-[#FECACA] bg-gradient-to-br from-[#FEF2F2] via-[#FFF5F5] to-[#FEE2E2]/70 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal direction="up">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-[1.5px] bg-[#B91C1C]" />
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
                    {t("home.processEyebrow")}
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#11161C] tracking-tight leading-[1.15]">
                  {t("home.processTitle")}
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#52606D] max-w-md leading-relaxed">
                {t("home.processSubtitle")}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#FECACA]/75 border border-[#FECACA] shadow-sm">
            {[
              {
                num: "01",
                phase: t("home.step1Phase"),
                icon: ClipboardCheck,
                title: t("home.step1Title"),
                desc: t("home.step1Desc"),
                footer: t("home.step1Footer"),
              },
              {
                num: "02",
                phase: t("home.step2Phase"),
                icon: FileCheck2,
                title: t("home.step2Title"),
                desc: t("home.step2Desc"),
                footer: t("home.step2Footer"),
              },
              {
                num: "03",
                phase: t("home.step3Phase"),
                icon: Factory,
                title: t("home.step3Title"),
                desc: t("home.step3Desc"),
                footer: t("home.step3Footer"),
              },
              {
                num: "04",
                phase: t("home.step4Phase"),
                icon: Truck,
                title: t("home.step4Title"),
                desc: t("home.step4Desc"),
                footer: t("home.step4Footer"),
              },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-white hover:bg-gradient-to-b hover:from-white hover:to-[#FFF5F5] transition-colors p-7 sm:p-8"
                >
                  <ScrollReveal
                    direction="up"
                    delayMs={idx * 90}
                    className="flex flex-col justify-between h-full"
                  >
                    <div>
                      <span className="block font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.12em] text-[#94A3B8]">
                        {step.phase}
                      </span>

                      <div className="flex items-center gap-3 my-6">
                        <span className="w-8 h-8 bg-red-grad text-white font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center shrink-0 shadow-xs">
                          {step.num}
                        </span>
                        <span className="flex-1 h-px bg-[#FEE2E2]" />
                        <Icon className="w-4 h-4 text-[#B91C1C]/70 shrink-0" />
                      </div>

                      <h3 className="font-[family-name:var(--font-display)] font-bold text-base sm:text-lg text-[#11161C] leading-snug">
                        {step.title}
                      </h3>

                      <p className="text-sm text-[#52606D] mt-2.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    <span className="block mt-10 pt-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#B91C1C]/80 font-medium">
                      {step.footer}
                    </span>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLIENT SECTORS + SOCIAL PROOF STRIP */}
      <section className="py-12 bg-gradient-to-r from-white via-[#FFF5F5] to-white border-b border-[#FECACA] overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal direction="up">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-[#B91C1C] font-semibold">
                  {t("home.clientsStripTitle")}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {[
                    "Oil & Gas Contractors",
                    "Drilling & Rig Services",
                    "Petrochemical Plants",
                    "Mining & Heavy Equipment",
                    "Engineering & EPC",
                  ].map((sector) => (
                    <span
                      key={sector}
                      className="px-3 py-1.5 rounded-md border border-[#FECACA] bg-white text-xs font-medium text-[#11161C]"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="lg:text-right shrink-0">
                  <p className="text-sm font-semibold text-[#11161C]">
                    {t("home.socialTitle")}
                  </p>
                  <p className="text-xs text-[#52606D] mt-0.5 mb-3">
                    {t("home.socialDesc")}
                  </p>
                  <div className="flex flex-wrap lg:justify-end gap-2">
                    {socialLinks.map((soc) => (
                      <a
                        key={soc.id}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#FECACA] bg-white hover:border-[#B91C1C] text-xs font-medium text-[#11161C] transition-colors"
                      >
                        <SocialIcon id={soc.id} className="w-3.5 h-3.5 text-[#DC2626]" />
                        {soc.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FINAL B2B CTA BANNER */}
      <section className="py-14 sm:py-16 bg-dark-grid border-b border-white/10 text-white overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal
            direction="up"
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/25 border border-white/15 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-red-100 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                {t("home.ctaBannerBadge")}
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight tracking-tight">
                {t("home.ctaBannerTitle")}
              </h2>
              <p className="text-sm sm:text-[15px] text-red-100/85 mt-3 leading-relaxed max-w-xl">
                {t("home.ctaBannerDesc")}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={waHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold shadow-lg transition-colors"
              >
                <SocialIcon id="whatsapp" className="w-4 h-4" />
                {t("hero.ctaWhatsapp")}
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/standar-bahan"
                className="inline-flex items-center px-5 py-3.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white/15 text-white text-sm font-medium transition-colors"
              >
                {t("nav.standards")}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
