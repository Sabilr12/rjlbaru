import React from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getPublishedCategories, getPublishedProducts } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site-config";
import ProductsSpotlightShowcase from "@/components/ProductsSpotlightShowcase";
import { ArrowRight, Search } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn
      ? "FRC Coverall & Workwear Catalog"
      : "Katalog Produk Wearpack FRC & Seragam Kerja",
    description: isEn
      ? "Browse Flame Retardant Cloth (FRC) coveralls, industrial drill workwear, and corporate uniforms in sizes S–5XL by RJL Group."
      : "Daftar wearpack/coverall FRC, seragam lapangan drill, dan seragam kantor ukuran S–5XL dari RJL Group Duri, Riau.",
    alternates: {
      languages: {
        id: `${SITE_URL}/id/produk`,
        en: `${SITE_URL}/en/products`,
      },
    },
  };
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as AppLocale;
  setRequestLocale(locale);

  const sp = await searchParams;
  const categorySlug = typeof sp.category === "string" ? sp.category : "all";
  const searchQuery = typeof sp.q === "string" ? sp.q : "";

  const t = await getTranslations();
  const [categories, products] = await Promise.all([
    getPublishedCategories(locale),
    getPublishedProducts({
      locale,
      categorySlug,
      search: searchQuery,
    }),
  ]);

  return (
    <div className="bg-gradient-to-b from-[#FFF5F5] via-white to-[#FEF2F2]/70">
      {/* Top Red Gradient Hero + Interactive Spotlight Carousel */}
      <section className="relative overflow-hidden bg-dark-grid text-white pt-10 sm:pt-14 pb-14 sm:pb-16 border-b border-[#7F1D1D]">
        {/* Header & Filter Strip */}
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FCA5A5]">
              {t("products.eyebrow")}
            </span>

            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1]">
              {t("products.title")}
            </h1>

            <p className="text-sm sm:text-base text-red-100/85 leading-relaxed">
              {t("products.subtitle")}
            </p>
          </div>

          {/* Category Filter Pills & Compact Search */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/produk"
                className={`px-4 py-2 rounded-full border text-xs font-semibold transition-all ${
                  categorySlug === "all"
                    ? "bg-white border-white text-[#7F1D1D] shadow-[0_10px_24px_-6px_rgba(255,255,255,0.45)] font-bold"
                    : "bg-white/10 border-white/20 text-white/90 hover:bg-white/20 hover:text-white"
                }`}
              >
                {t("products.allCategories")}
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={{ pathname: "/produk", query: { category: cat.slug } }}
                  className={`px-4 py-2 rounded-full border text-xs font-semibold transition-all ${
                    categorySlug === cat.slug
                      ? "bg-white border-white text-[#7F1D1D] shadow-[0_10px_24px_-6px_rgba(255,255,255,0.45)] font-bold"
                      : "bg-white/10 border-white/20 text-white/90 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {cat.name} ({cat.productCount})
                </Link>
              ))}
            </div>

            <form
              method="GET"
              className="flex items-center gap-2.5 w-full max-w-md"
            >
              {categorySlug !== "all" && (
                <input type="hidden" name="category" value={categorySlug} />
              )}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder={t("products.searchPlaceholder")}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-white/80 bg-white text-base sm:text-sm text-[#11161C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-white/60 shadow-lg"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-red-grad border border-white/25 hover:opacity-95 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-opacity shrink-0 shadow-lg"
              >
                {t("products.filterButton")}
              </button>
            </form>
          </div>
        </div>

        {/* Main Spotlight Carousel */}
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 pt-8">
          {products.length === 0 ? (
            <div className="max-w-xl mx-auto rounded-2xl border border-white/20 bg-black/25 backdrop-blur-md p-12 text-center space-y-4 shadow-xl">
              <p className="text-sm text-red-50">
                {t("products.emptyState")}
              </p>
              {(categorySlug !== "all" || searchQuery) && (
                <Link
                  href="/produk"
                  className="inline-flex items-center px-5 py-2.5 rounded-full bg-white text-[#7F1D1D] hover:bg-red-50 text-xs font-bold shadow-sm transition-colors"
                >
                  {t("products.resetFilter")}
                </Link>
              )}
            </div>
          ) : (
            <ProductsSpotlightShowcase
              products={products}
              labels={{
                moqLabel: t("products.moqLabel"),
                viewDetailShort: t("products.viewDetailShort"),
                noImage: t("products.noImage"),
                perPcs: t("products.perPcs"),
                priceOnRequest: t("products.priceOnRequest"),
                videoTab: t("products.videoTab"),
                featuredBadge: locale === "en" ? "FEATURED" : "UNGGULAN",
              }}
            />
          )}
        </div>
      </section>

      {/* Clean Light Transition Band Separating Showcase from Red Footer */}
      <section className="py-12 sm:py-14">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-2xl bg-dark-grid text-white p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-[#7F1D1D] shadow-lg">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
                {t("products.customCtaTitle")}
              </h2>
              <p className="text-sm text-red-100/85 mt-1.5 leading-relaxed">
                {t("products.customCtaDesc")}
              </p>
            </div>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-red-50 text-[#7F1D1D] text-sm font-bold shrink-0 shadow-md transition-colors"
            >
              <span>{t("products.customCtaBtn")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
