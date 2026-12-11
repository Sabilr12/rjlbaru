import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  SITE_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_RAW,
  CONTACT_PHONE_TEL,
  WORKSHOP_MAPS_URL,
  WORKSHOP_DIRECTIONS_URL,
  WORKSHOP_MAPS_EMBED_URL,
  buildWhatsAppUrl,
  getSocialLinks,
} from "@/lib/site-config";
import { SocialIcon } from "@/components/SocialIcons";
import { MapPin, Clock, Mail, Phone, ArrowUpRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Contact Us" : "Hubungi Kami",
    alternates: {
      languages: {
        id: `${SITE_URL}/id/kontak`,
        en: `${SITE_URL}/en/contact`,
      },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const socialLinks = getSocialLinks();

  const waUrl = buildWhatsAppUrl(
    locale === "en"
      ? "Hello RJL, I would like to discuss workwear orders."
      : "Halo RJL, saya ingin diskusi pemesanan wearpack / seragam kerja."
  );

  const dailySchedule = [
    { day: t("daySen"), hours: t("hoursRange") },
    { day: t("daySel"), hours: t("hoursRange") },
    { day: t("dayRab"), hours: t("hoursRange") },
    { day: t("dayKam"), hours: t("hoursRange") },
    { day: t("dayJum"), hours: t("hoursRange") },
    { day: t("daySab"), hours: t("hoursRange") },
    { day: t("dayMin"), hours: t("hoursRange") },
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

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          {/* 3-Column Rounded Contact Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Phone & WhatsApp */}
            <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-7 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-[#B91C1C]">
                <Phone className="w-4 h-4 shrink-0" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider font-semibold">
                  {t("phoneLabel")}
                </span>
              </div>
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="block font-[family-name:var(--font-display)] text-xl font-bold text-[#11161C] hover:text-[#B91C1C] tabular-nums transition-colors"
              >
                {CONTACT_PHONE_RAW}
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] hover:underline pt-1"
              >
                <SocialIcon id="whatsapp" className="w-3.5 h-3.5" />
                <span>{t("waBtn")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Official Email */}
            <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-7 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-[#B91C1C]">
                <Mail className="w-4 h-4 shrink-0" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider font-semibold">
                  {t("emailLabel")}
                </span>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="block font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#11161C] hover:text-[#B91C1C] break-all transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] hover:underline pt-1"
              >
                <span>{locale === "en" ? "Send email" : "Kirim email"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Workshop Address */}
            <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 sm:p-7 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-[#B91C1C]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider font-semibold">
                  {t("workshopTitle")}
                </span>
              </div>
              <p className="text-sm font-semibold text-[#11161C] leading-relaxed">
                {t("workshopAddress")}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                <a
                  href={WORKSHOP_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] hover:underline"
                >
                  <span>{t("openMapsBtn")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={WORKSHOP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#11161C] hover:text-[#B91C1C] hover:underline"
                >
                  <span>{t("directionsBtn")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* 2-Column Layout: Operating Hours & Social (Left) + Workshop Photo & Sharelok Map (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column */}
            <div className="lg:col-span-5 space-y-6">
              {/* Operating Hours Table Card */}
              <div className="rounded-2xl border border-[#FECACA]/80 bg-white overflow-hidden shadow-xs">
                <div className="px-6 py-4 bg-red-grad text-white flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 shrink-0" />
                    <h2 className="font-[family-name:var(--font-display)] font-bold text-sm sm:text-base tracking-wide">
                      {t("hoursTitle")}
                    </h2>
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-red-100">
                    {t("hoursBadge")}
                  </span>
                </div>

                <dl className="divide-y divide-[#FEE2E2]">
                  {dailySchedule.map((item) => (
                    <div
                      key={item.day}
                      className="px-6 py-3.5 flex items-center justify-between gap-4 text-sm hover:bg-[#FFF5F5]/45 transition-colors"
                    >
                      <dt className="font-semibold text-[#11161C]">{item.day}</dt>
                      <dd className="font-[family-name:var(--font-mono)] text-xs sm:text-sm text-[#334155] tabular-nums">
                        {item.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Official Social Media */}
              {socialLinks.length > 0 && (
                <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-6 space-y-4 shadow-xs">
                  <h2 className="font-[family-name:var(--font-display)] font-bold text-sm text-[#11161C]">
                    {t("socialTitle")}
                  </h2>
                  <div className="grid grid-cols-2 gap-2.5">
                    {socialLinks.map((soc) => (
                      <a
                        key={soc.id}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-[#FECACA]/80 hover:border-[#B91C1C] hover:bg-[#FFF5F5]/60 text-xs font-semibold text-[#11161C] transition-colors group"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <SocialIcon
                            id={soc.id}
                            className="w-4 h-4 text-[#B91C1C]"
                          />
                          <span>{soc.label}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#52606D] group-hover:text-[#B91C1C]" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Storefront Photo + Embedded Google Map */}
            <div className="lg:col-span-7 space-y-6">
              {/* Storefront Photo (logo_tempat.png) */}
              <div className="rounded-2xl border border-[#FECACA]/80 bg-white overflow-hidden shadow-xs">
                <div className="aspect-[16/9] bg-[#FFF5F5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo_tempat.png"
                    alt={t("workshopPhotoCaption")}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-5 py-3 border-t border-[#FEE2E2] bg-white flex items-center gap-2 text-xs text-[#52606D]">
                  <MapPin className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
                  <span>{t("workshopPhotoCaption")}</span>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-2xl border border-[#FECACA]/80 bg-white overflow-hidden shadow-xs">
                <div className="w-full h-[260px] sm:h-[360px] bg-[#FFF5F5]">
                  <iframe
                    title={t("mapTitle")}
                    src={WORKSHOP_MAPS_EMBED_URL}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
