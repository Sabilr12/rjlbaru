import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/site-config";
import { getPublicClients } from "@/lib/catalog";
import ClientsDirectory from "@/components/ClientsDirectory";
import { ArrowRight, FileText } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Clients & Industries" : "Klien & Sektor Industri",
    alternates: {
      languages: {
        id: `${SITE_URL}/id/klien`,
        en: `${SITE_URL}/en/clients`,
      },
    },
  };
}

export const dynamic = "force-dynamic";

export default async function ClientsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("clients");
  const tNav = await getTranslations("nav");

  const publicClients = await getPublicClients();

  const directoryLabels = {
    listTitle: t("listTitle"),
    listSubtitle: t("listSubtitle"),
    listEmpty: t("listEmpty"),
    clientSearchPlaceholder: t("clientSearchPlaceholder"),
    emptySearch: t("emptySearch"),
    gridView: t("gridView"),
    tableView: t("tableView"),
    statCompanies: t("statCompanies"),
    colNo: t("colNo"),
    colCompany: t("colCompany"),
    showingText: t("showingText"),
    ofText: t("ofText"),
    clientsUnit: t("clientsUnit"),
    showAllBtn: t("showAllBtn"),
    paginateBtn: t("paginateBtn"),
  };

  return (
    <div className="bg-gradient-to-b from-[#FFF5F5] via-white to-[#FEF2F2]/70">
      {/* Editorial Crimson Header */}
      <section className="pt-12 sm:pt-16 pb-10 sm:pb-12 bg-dark-grid text-white border-b border-[#7F1D1D]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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

            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm sm:text-[15px] text-red-100/85 leading-relaxed">
                {t("subtitle")}
              </p>

              <div className="rounded-xl border border-white/15 border-l-4 border-l-[#FCA5A5] bg-black/20 px-4 py-3 flex items-start gap-2.5 text-xs text-red-100/85 italic leading-relaxed">
                <FileText className="w-4 h-4 text-[#FCA5A5] shrink-0 mt-0.5" />
                <span>{t("disclaimer")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Directory + Sectors */}
      <section className="py-12 sm:py-16">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <ClientsDirectory
            clients={publicClients}
            labels={directoryLabels}
          />

          {/* Bottom CTA */}
          <div className="rounded-2xl bg-dark-grid text-white p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-[#7F1D1D] shadow-lg">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
                {t("ctaTitle")}
              </h2>
              <p className="text-sm text-red-100/85 mt-2 leading-relaxed">
                {t("ctaDesc")}
              </p>
            </div>
            <Link
              href="/produk"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-red-50 text-[#991B1B] text-sm font-bold shrink-0 shadow-md transition-colors"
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
