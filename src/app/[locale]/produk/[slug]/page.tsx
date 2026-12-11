import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getPublishedProductBySlug } from "@/lib/catalog";
import { SITE_URL, buildWhatsAppUrl, formatRupiah } from "@/lib/site-config";
import ProductDetailMedia from "@/components/ProductDetailMedia";
import { SocialIcon } from "@/components/SocialIcons";
import {
  ArrowRight,
  Check,
  Ruler,
  ShieldCheck,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getPublishedProductBySlug(slug, locale as AppLocale);
  if (!product) return {};

  const canonical =
    locale === "en"
      ? `${SITE_URL}/en/products/${product.slug}`
      : `${SITE_URL}/id/produk/${product.slug}`;

  const primaryImage = product.images[0]?.url
    ? `${SITE_URL}${product.images[0].url}`
    : undefined;

  return {
    title: product.name,
    description: product.shortDesc || product.description,
    openGraph: {
      title: `${product.name} | RJL Group`,
      description: product.shortDesc || product.description,
      url: canonical,
      type: "website",
      ...(primaryImage ? { images: [{ url: primaryImage }] } : {}),
    },
    alternates: {
      canonical,
      languages: {
        id: `${SITE_URL}/id/produk/${product.slug}`,
        en: `${SITE_URL}/en/products/${product.slug}`,
      },
    },
  };
}

const SIZE_CHART = [
  { size: "S", chest: "96–100", waist: "78–84", hip: "96–100", height: "160–167" },
  { size: "M", chest: "102–106", waist: "85–90", hip: "102–106", height: "165–172" },
  { size: "L", chest: "108–112", waist: "91–96", hip: "108–112", height: "170–176" },
  { size: "XL", chest: "114–118", waist: "97–102", hip: "114–118", height: "173–180" },
  { size: "2XL", chest: "120–126", waist: "103–110", hip: "120–126", height: "175–183" },
  { size: "3XL", chest: "128–134", waist: "111–118", hip: "128–134", height: "175–185" },
  { size: "4XL", chest: "136–142", waist: "119–126", hip: "136–142", height: "176–186" },
  { size: "5XL", chest: "144–150", waist: "127–134", hip: "144–150", height: "176–188" },
];

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as AppLocale;
  setRequestLocale(locale);

  const product = await getPublishedProductBySlug(slug, locale);
  if (!product) {
    notFound();
  }

  const t = await getTranslations();
  const shareUrl =
    locale === "en"
      ? `${SITE_URL}/en/products/${product.slug}`
      : `${SITE_URL}/id/produk/${product.slug}`;

  const moqSuffix = product.moq ? ` (MOQ: ${product.moq})` : "";
  const waProductUrl = buildWhatsAppUrl(
    locale === "en"
      ? `Hello RJL, I would like to order / inquire about "${product.name}"${moqSuffix}.`
      : `Halo RJL, saya ingin memesan / menanyakan produk "${product.name}"${moqSuffix}.`
  );

  const hasSpecs = Boolean(
    product.fabric ||
      product.gsm ||
      product.standardCode ||
      product.moq ||
      product.leadTime ||
      product.sizes.length > 0 ||
      product.colors.length > 0
  );

  // JSON-LD Product Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDesc || product.description,
    category: product.categoryName,
    brand: {
      "@type": "Brand",
      name: "RJL Group",
    },
    material: product.fabric,
    url: shareUrl,
  };

  const heroSummary = product.shortDesc || product.description;
  const heroPills = [
    product.fabric && product.gsm
      ? `${product.fabric} ${product.gsm}`
      : product.fabric || product.gsm,
    product.standardCode,
    product.leadTime,
    product.moq ? `${t("products.moqLabel")} ${product.moq}` : "",
  ]
    .filter(Boolean)
    .slice(0, 3);

  const sizeRangeSummary =
    product.sizes.length > 1
      ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
      : product.sizes[0] || "";
  const moqAndSizeLine = [
    product.moq ? `${t("products.moqLabel")}: ${product.moq}` : "",
    sizeRangeSummary ? `${t("products.sizesLabel")}: ${sizeRangeSummary}` : "",
  ]
    .filter(Boolean)
    .join("  |  ");

  return (
    <div className="bg-gradient-to-b from-[#FFF5F5]/45 via-[#F8FAFC] to-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Full-Width Crimson Gradient Hero Banner */}
      <section className="relative overflow-hidden bg-dark-grid text-white py-9 sm:py-11 border-b border-[#7F1D1D]">
        {/* Subtle Decorative Offshore Rig Linework */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 180"
          fill="none"
          className="pointer-events-none hidden lg:block absolute right-10 bottom-0 h-44 w-auto text-white/[0.08]"
        >
          <path
            d="M40 180V125H130V180M65 125V85H105V125M210 180L245 30H275L310 180M225 130H295M233 95H287M241 60H279M155 180V145H200V180M20 180H340"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1 rounded-full bg-black/25 border border-white/20 text-[11px] font-[family-name:var(--font-mono)] font-semibold uppercase tracking-wider text-red-50">
            <span>{product.categoryName}</span>
            <span className="text-white/40">·</span>
            <span>{product.promoLabel || t("products.safetyCompliant")}</span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-tight max-w-4xl">
            {product.name}
          </h1>

          {heroSummary && (
            <p className="text-sm sm:text-[15px] text-red-100/90 leading-relaxed max-w-3xl">
              {heroSummary}
            </p>
          )}

          {heroPills.length > 0 && (
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              {heroPills.map((pill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/20 border border-white/20 text-xs font-medium text-white/95 backdrop-blur-xs"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main 2-Column Showcase & Specifications */}
      <section className="py-10 sm:py-12">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Framed Product Photos & Video (Sticky on Desktop) */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <ProductDetailMedia
                images={product.images}
                videoUrl={product.videoUrl}
                videoTabLabel={t("products.videoTab")}
                photoTabLabel={t("products.photoTab")}
                noImageLabel={t("products.noImage")}
                badgeLabel={product.promoLabel || product.categoryName}
              />
            </div>

            {/* Right: Price/B2B CTA Card, Specs Table, Features & Customization */}
            <div className="lg:col-span-6 space-y-6">
              {/* Price & Primary WhatsApp Action Card */}
              <div className="rounded-2xl border border-[#E2E4E8] bg-white p-6 sm:p-7 space-y-4 shadow-[0_14px_38px_-18px_rgba(17,22,28,0.12)]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-[family-name:var(--font-mono)] font-semibold uppercase tracking-wider text-[#52606D]">
                      {t("products.priceB2bLabel")}
                    </span>

                    {product.finalPriceIdr != null ? (
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#11161C] tracking-tight">
                          {formatRupiah(product.finalPriceIdr)}
                        </span>
                        <span className="text-sm text-[#52606D] font-medium">
                          {t("products.perPcs")}
                        </span>
                        {product.discountPercent > 0 && product.priceIdr != null && (
                          <span className="text-sm text-[#94A3B8] line-through">
                            {formatRupiah(product.priceIdr)}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[#11161C]">
                        {t("products.priceOnRequest")}
                      </p>
                    )}

                    {moqAndSizeLine && (
                      <p className="text-xs text-[#52606D] pt-0.5">
                        {moqAndSizeLine}
                      </p>
                    )}
                  </div>

                  {product.discountPercent > 0 && product.priceIdr != null && (
                    <span className="px-3.5 py-1 rounded-full bg-[#B91C1C] text-white font-[family-name:var(--font-mono)] text-xs font-bold shadow-2xs">
                      {t("products.savePrefix")} {product.discountPercent}%
                    </span>
                  )}
                </div>

                <a
                  href={waProductUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-red-grad hover:opacity-95 text-white text-sm sm:text-base font-bold shadow-[0_10px_24px_-8px_rgba(127,29,29,0.55)] transition-opacity"
                >
                  <span className="w-5 h-5 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0">
                    <SocialIcon id="whatsapp" className="w-3.5 h-3.5" />
                  </span>
                  <span>{t("products.whatsappDetailBtn")}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <div className="pt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#52606D]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    {t("products.trustSample")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    {t("products.trustShipping")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    {t("products.trustEmbroidery")}
                  </span>
                </div>
              </div>

              {/* Clean White Technical Specs Card */}
              {hasSpecs && (
                <div className="rounded-2xl border border-[#E2E4E8] bg-white overflow-hidden shadow-xs">
                  <div className="px-6 py-4 border-b border-[#E2E4E8]">
                    <h2 className="font-[family-name:var(--font-display)] font-bold text-base sm:text-lg text-[#11161C]">
                      {t("products.specsTitle")}
                    </h2>
                  </div>

                  <dl className="divide-y divide-[#F1F5F9] text-sm">
                    {product.fabric && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 px-6 py-3.5">
                        <dt className="text-[#52606D]">
                          {t("products.fabricLabel")}
                        </dt>
                        <dd className="col-span-2 font-semibold text-[#11161C]">
                          {product.fabric}
                        </dd>
                      </div>
                    )}
                    {product.gsm && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 px-6 py-3.5">
                        <dt className="text-[#52606D]">
                          {t("products.gsmLabel")}
                        </dt>
                        <dd className="col-span-2 font-[family-name:var(--font-mono)] font-semibold text-[#11161C]">
                          {product.gsm}
                        </dd>
                      </div>
                    )}
                    {product.standardCode && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 px-6 py-3.5">
                        <dt className="text-[#52606D]">
                          {t("products.standardLabel")}
                        </dt>
                        <dd className="col-span-2 font-semibold text-[#11161C] flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                          <span>{product.standardCode}</span>
                        </dd>
                      </div>
                    )}
                    {product.moq && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 px-6 py-3.5">
                        <dt className="text-[#52606D]">
                          {t("products.moqLabel")}
                        </dt>
                        <dd className="col-span-2 font-semibold text-[#B91C1C]">
                          {product.moq}
                        </dd>
                      </div>
                    )}
                    {product.leadTime && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 px-6 py-3.5">
                        <dt className="text-[#52606D]">
                          {t("products.leadTimeLabel")}
                        </dt>
                        <dd className="col-span-2 font-medium text-[#11161C]">
                          {product.leadTime}
                        </dd>
                      </div>
                    )}
                    {product.sizes.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-3 px-6 py-3.5">
                        <dt className="text-[#52606D]">
                          {t("products.sizesLabel")}
                        </dt>
                        <dd className="col-span-2 flex flex-wrap gap-1.5">
                          {product.sizes.map((sz) => (
                            <span
                              key={sz}
                              className="px-2.5 py-0.5 rounded-full border border-[#FECACA] bg-[#FFF5F5] text-[#991B1B] text-xs font-[family-name:var(--font-mono)] font-semibold"
                            >
                              {sz}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                    {product.colors.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-3 px-6 py-3.5">
                        <dt className="text-[#52606D]">
                          {t("products.colorsLabel")}
                        </dt>
                        <dd className="col-span-2 flex flex-wrap gap-2">
                          {product.colors.map((c) => (
                            <span
                              key={c.hex + c.name}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#E2E4E8] bg-[#F8FAFC] text-xs font-medium text-[#11161C]"
                            >
                              <span
                                style={{ backgroundColor: c.hex }}
                                className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                              />
                              {c.name}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              {/* Full Description (shown if longer or distinct from shortDesc) */}
              {product.description && product.description !== heroSummary && (
                <div className="rounded-2xl border border-[#E2E4E8] bg-white p-6 space-y-2 shadow-xs">
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Construction Features */}
              {product.features.length > 0 && (
                <div className="rounded-2xl border border-[#E2E4E8] bg-white p-6 space-y-3 shadow-xs">
                  <h2 className="font-[family-name:var(--font-display)] font-bold text-base text-[#11161C]">
                    {t("products.featuresLabel")}
                  </h2>
                  <ul className="space-y-2.5 text-sm text-[#334155]">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Customization */}
              {product.customOptions && (
                <div className="rounded-2xl border border-[#FECACA] bg-[#FFF5F5]/75 p-6 space-y-1.5">
                  <h2 className="font-[family-name:var(--font-display)] font-bold text-base text-[#7F1D1D]">
                    {t("products.customLabel")}
                  </h2>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {product.customOptions}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Size Chart S - 5XL */}
          <div className="mt-12 rounded-2xl border border-[#E2E4E8] bg-white overflow-hidden shadow-xs">
            <div className="bg-red-grad text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Ruler className="w-5 h-5 text-red-200 shrink-0" />
                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold">
                  {t("products.sizeChartTitle")}
                </h2>
              </div>
            </div>

            <p className="px-6 py-4 text-xs sm:text-sm text-[#52606D] border-b border-[#E2E4E8] bg-[#FFF5F5]/35">
              {t("products.sizeChartNote")}
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FFF5F5] border-b border-[#FECACA]/70 text-[#991B1B] text-xs font-[family-name:var(--font-mono)] uppercase">
                    <th className="px-6 py-3.5">{t("products.sizeCol")}</th>
                    <th className="px-6 py-3.5">{t("products.chestCol")}</th>
                    <th className="px-6 py-3.5">{t("products.waistCol")}</th>
                    <th className="px-6 py-3.5">{t("products.hipCol")}</th>
                    <th className="px-6 py-3.5">{t("products.heightCol")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E4E8] font-[family-name:var(--font-mono)] text-xs sm:text-sm">
                  {SIZE_CHART.map((row) => (
                    <tr
                      key={row.size}
                      className="hover:bg-[#FFF5F5]/55 transition-colors"
                    >
                      <td className="px-6 py-3 font-bold text-[#B91C1C]">
                        {row.size}
                      </td>
                      <td className="px-6 py-3 text-[#11161C]">{row.chest} cm</td>
                      <td className="px-6 py-3 text-[#11161C]">{row.waist} cm</td>
                      <td className="px-6 py-3 text-[#11161C]">{row.hip} cm</td>
                      <td className="px-6 py-3 text-[#11161C]">{row.height} cm</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
