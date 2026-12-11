import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatRupiah } from "@/lib/site-config";
import { ArrowRight, Play } from "lucide-react";
import type { LocalizedProduct } from "@/lib/catalog";

interface ProductCardProps {
  product: LocalizedProduct;
  labels: {
    moqLabel: string;
    fabricLabel: string;
    viewDetail: string;
    noImage: string;
  };
}

/**
 * Clean editorial product card used on Homepage Featured Products and /produk catalog.
 */
export default function ProductCard({ product, labels }: ProductCardProps) {
  const primaryImage = product.images[0];
  const tp = useTranslations("products");
  const hasDiscount = product.discountPercent > 0 && product.priceIdr != null;
  const specSummary = [
    product.fabric || product.gsm,
    product.moq ? `${labels.moqLabel} ${product.moq}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      href={{ pathname: "/produk/[slug]", params: { slug: product.slug } }}
      className="group h-full rounded-[24px] p-2.5 border border-[#FECACA]/85 bg-white hover:border-[#B91C1C] shadow-[0_14px_34px_-16px_rgba(127,29,29,0.20)] hover:shadow-[0_20px_45px_-14px_rgba(127,29,29,0.28)] transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Visual Frame with smooth rounded corners on all four edges */}
      <div className="relative aspect-[4/5] rounded-[18px] bg-[#FFF5F5] overflow-hidden">
        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage.url}
            alt={primaryImage.alt}
            className="w-full h-full object-cover object-[50%_20%] group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : product.videoUrl ? (
          <>
            <video
              src={`${product.videoUrl}#t=0.5`}
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-[family-name:var(--font-mono)]">
              <Play className="w-3 h-3 fill-current" />
              {tp("videoTab")}
            </span>
          </>
        ) : (
          <div className="w-full h-full bg-[#FFF5F5] flex flex-col items-center justify-center p-6 text-center">
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
              {product.categoryName}
            </span>
            <span className="text-xs text-[#52606D] mt-1.5">
              {labels.noImage}
            </span>
          </div>
        )}

        {hasDiscount && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-red-grad text-white font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wide shadow-sm">
            -{product.discountPercent}%
          </span>
        )}
      </div>

      {/* Body */}
      <div className="px-3 pt-4 pb-3 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[#B91C1C]">
              {product.categoryName}
            </span>
            {product.promoLabel && (
              <span className="px-2.5 py-0.5 rounded-full border border-[#FECACA] bg-[#FFF5F5] text-[#B91C1C] text-[10px] font-[family-name:var(--font-mono)] font-semibold uppercase tracking-wider">
                {product.promoLabel}
              </span>
            )}
          </div>

          <h3 className="font-[family-name:var(--font-display)] font-bold text-base sm:text-lg text-[#11161C] leading-snug group-hover:text-[#B91C1C] transition-colors line-clamp-2">
            {product.name}
          </h3>

          {(product.shortDesc || product.description) && (
            <p className="text-xs sm:text-[13px] text-[#52606D] line-clamp-2 leading-relaxed">
              {product.shortDesc || product.description}
            </p>
          )}
        </div>

        {/* Bottom Price + Spec + Rounded Action Button */}
        <div className="pt-3 border-t border-[#FEE2E2] flex items-center justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            {product.finalPriceIdr != null ? (
              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#11161C]">
                  {formatRupiah(product.finalPriceIdr)}
                </span>
                <span className="text-[11px] text-[#52606D]">
                  {tp("perPcs")}
                </span>
                {hasDiscount && product.priceIdr != null && (
                  <span className="text-[11px] text-[#94A3B8] line-through">
                    {formatRupiah(product.priceIdr)}
                  </span>
                )}
              </div>
            ) : (
              <span className="block text-xs font-semibold text-[#11161C]">
                {tp("priceOnRequest")}
              </span>
            )}

            {specSummary && (
              <p className="text-[11px] text-[#64748B] truncate">{specSummary}</p>
            )}
          </div>

          <span
            aria-label={labels.viewDetail}
            className="w-9 h-9 rounded-full bg-[#FEF2F2] border border-[#FECACA] group-hover:border-[#991B1B] group-hover:bg-red-grad group-hover:text-white text-[#B91C1C] flex items-center justify-center shrink-0 transition-all shadow-2xs"
          >
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
