"use client";

import BrandLogo from "./BrandLogo";
import React, { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE_RAW,
  getSocialLinks,
  WORKSHOP_MAPS_URL,
} from "@/lib/site-config";
import { SocialIcon } from "./SocialIcons";

export default function SiteFooter() {
  const t = useTranslations();
  const locale = useLocale();
  const socialLinks = getSocialLinks();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const waUrl = buildWhatsAppUrl(
    locale === "en"
      ? "Hello RJL Konveksi, I would like to inquire about FRC coveralls / workwear procurement."
      : "Halo RJL Konveksi, saya ingin konsultasi pengadaan wearpack FRC / seragam kerja."
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#450A0A] via-[#5C0C0C] to-[#3B0707] text-red-100 border-t border-white/10 mt-auto">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-[calc(3.5rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <BrandLogo className="w-11 h-11 rounded-full bg-white p-1 shrink-0" />
              <div className="font-[family-name:var(--font-display)] font-bold text-white text-base leading-snug">
                {t("brand.name")}
              </div>
            </div>

            <p className="text-sm text-red-100/80 leading-relaxed max-w-sm">
              {t("footer.desc")}
            </p>

            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-white/15 bg-black/25 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-red-100">
                <ShieldCheck className="w-3.5 h-3.5 text-red-300 shrink-0" />
                {t("footer.badge")}
              </span>
            </div>

            {socialLinks.length > 0 && (
              <div className="flex items-center gap-2 pt-1">
                {socialLinks.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    title={soc.label}
                    className="w-9 h-9 rounded border border-white/15 bg-black/20 hover:bg-white/10 hover:border-white/30 text-red-100 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <SocialIcon id={soc.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="pb-3 mb-4 border-b border-white/15 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-white/80 font-semibold">
              {t("footer.menuTitle")}
            </h4>
            <ul className="space-y-3 text-sm text-red-100/85">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-white transition-colors">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link href="/klien" className="hover:text-white transition-colors">
                  {t("nav.clients")}
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-white transition-colors">
                  {t("nav.contact")}
                </Link>
              </li>
              <li>
                <Link href="/privasi" className="hover:text-white transition-colors">
                  {t("nav.privacy")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products & Standards */}
          <div className="lg:col-span-2">
            <h4 className="pb-3 mb-4 border-b border-white/15 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-white/80 font-semibold">
              {t("footer.productsTitle")}
            </h4>
            <ul className="space-y-3 text-sm text-red-100/85">
              <li>
                <Link href="/produk" className="hover:text-white transition-colors">
                  {t("nav.products")}
                </Link>
              </li>
              <li>
                <Link href="/standar-bahan" className="hover:text-white transition-colors">
                  {t("nav.standards")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="pb-3 mb-4 border-b border-white/15 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-white/80 font-semibold">
              {t("footer.contactTitle")}
            </h4>
            <div className="space-y-3">
              {/* Workshop card */}
              <a
                href={WORKSHOP_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 bg-black/20 hover:bg-black/30 p-3.5 flex items-start gap-3 transition-colors group"
              >
                <MapPin className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-white flex items-center justify-between gap-2">
                    <span>{t("footer.workshopCardTitle")}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-red-200/70 group-hover:text-white shrink-0" />
                  </div>
                  <div className="text-xs text-red-100/80 mt-1 leading-relaxed">
                    {t("contact.workshopAddress")}
                  </div>
                </div>
              </a>

              {/* Email card with copy button */}
              <div className="rounded-lg border border-white/15 bg-black/20 p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-red-300 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-red-100/70">
                      {t("footer.emailCardTitle")}
                    </div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="block text-xs font-semibold text-white hover:underline truncate"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 rounded border border-white/15 bg-white/5 hover:bg-white/15 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-red-100 shrink-0 cursor-pointer transition-colors"
                >
                  {copiedEmail ? t("footer.copiedBtn") : t("footer.copyBtn")}
                </button>
              </div>

              {/* WhatsApp B2B card */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-emerald-500/35 bg-emerald-950/35 hover:bg-emerald-900/40 p-3.5 flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                    <SocialIcon id="whatsapp" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white">
                      WhatsApp · {CONTACT_PHONE_RAW}
                    </div>
                    <div className="text-[11px] text-emerald-200/85 truncate">
                      {t("footer.waCardSubtitle")}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-emerald-300 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-red-100/75">
          <p>
            © {new Date().getFullYear()} {t("footer.copyright")}
          </p>
          <p className="font-[family-name:var(--font-mono)]">
            Duri, Riau · S–5XL · FRC &amp; Industrial Workwear
          </p>
        </div>
      </div>
    </footer>
  );
}