"use client";

import React, { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { formatRupiah } from "@/lib/site-config";
import type { LocalizedProduct } from "@/lib/catalog";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";

interface ProductsSpotlightShowcaseProps {
  products: LocalizedProduct[];
  labels: {
    moqLabel: string;
    viewDetailShort: string;
    noImage: string;
    perPcs: string;
    priceOnRequest: string;
    videoTab: string;
    featuredBadge: string;
  };
}

/**
 * Interactive center-focus spotlight product carousel with smooth 60fps sliding,
 * scaling, and touch-swipe animations across 1, 2, 3, or 5+ products.
 */
export default function ProductsSpotlightShowcase({
  products,
  labels,
}: ProductsSpotlightShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = products.length;

  if (count === 0) return null;

  const safeActive = ((activeIndex % count) + count) % count;

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || count < 2) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  // Used only for invisible height-sizing spacer so the animated stage never clips
  const spacerProduct = products[safeActive] ?? products[0];

  const getDesktopTransform = (index: number, offset: number): string => {
    if (count === 1) return "translate3d(-50%, 0, 0) scale(1)";
    if (count === 2) {
      const isLeft = index === 0;
      const isCenter = index === safeActive;
      const xShift = isLeft ? "-106%" : "6%";
      const yShift = isCenter ? "-6px" : "4px";
      const scale = isCenter ? 1.03 : 0.94;
      return `translate3d(${xShift}, ${yShift}, 0) scale(${scale})`;
    }
    if (offset === 0) return "translate3d(-50%, -6px, 0) scale(1.04)";
    if (offset === -1) return "translate3d(-158%, 6px, 0) scale(0.95)";
    if (offset === 1) return "translate3d(58%, 6px, 0) scale(0.95)";
    if (offset === -2) return "translate3d(-262%, 12px, 0) scale(0.90)";
    if (offset === 2) return "translate3d(162%, 12px, 0) scale(0.90)";
    return offset < 0
      ? "translate3d(-320%, 20px, 0) scale(0.82)"
      : "translate3d(220%, 20px, 0) scale(0.82)";
  };

  return (
    <div
      className="relative"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top-Right Compact Desktop Arrow Strip */}
      {count > 1 && (
        <div className="hidden sm:flex items-center justify-end gap-2 mb-2 px-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous product"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next product"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Carousel Stage + Side Arrows */}
      <div className="relative overflow-hidden py-4 px-2 sm:px-6">
        {count > 1 && (
          <button
            type="button"
            onClick={prev}
            aria-label="Previous product"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#450A0A]/85 border border-white/25 hover:border-white text-white shadow-xl transition-all cursor-pointer z-40 absolute left-1 lg:left-3 top-1/2 -translate-y-1/2 backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="relative w-full max-w-screen-2xl mx-auto">
          {/* Invisible auto-height spacer matching exact card dimensions */}
          <div
            aria-hidden="true"
            className="invisible pointer-events-none w-full max-w-[330px] md:w-[270px] lg:w-[290px] mx-auto"
          >
            <SpotlightCard
              product={spacerProduct}
              index={safeActive}
              isCenter
              labels={labels}
              onFocus={() => {}}
            />
          </div>

          {/* Mobile (< md) smooth sliding deck */}
          <div className="md:hidden absolute inset-0 flex items-center justify-center">
            {products.map((product, index) => {
              let offset = index - safeActive;
              if (count > 2) {
                if (offset > count / 2) offset -= count;
                if (offset < -count / 2) offset += count;
              }
              const isCenter = index === safeActive;
              const translateX =
                offset === 0
                  ? "0%"
                  : offset < 0
                  ? "-108%"
                  : "108%";

              return (
                <div
                  key={`mobile-${product.id}`}
                  style={{
                    transform: `translate3d(${translateX}, 0, 0) scale(${
                      isCenter ? 1 : 0.92
                    })`,
                    opacity: isCenter ? 1 : 0,
                  }}
                  className={`absolute w-full max-w-[330px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                    isCenter ? "z-30 pointer-events-auto" : "z-10 pointer-events-none"
                  }`}
                >
                  <SpotlightCard
                    product={product}
                    index={index}
                    isCenter={isCenter}
                    labels={labels}
                    onFocus={() => setActiveIndex(index)}
                  />
                </div>
              );
            })}
          </div>

          {/* Desktop (>= md) smooth coverflow sliding stage */}
          <div className="hidden md:block absolute inset-0">
            {products.map((product, index) => {
              let offset = index - safeActive;
              if (count > 2) {
                if (offset > count / 2) offset -= count;
                if (offset < -count / 2) offset += count;
              }
              const absOffset = Math.abs(offset);
              const isCenter = index === safeActive;
              const isVisible =
                count <= 4 ? absOffset <= 1 : absOffset <= 2;

              const zClass = isCenter
                ? "z-30"
                : absOffset === 1
                ? "z-20"
                : "z-10";

              const visibilityOpacity = !isVisible
                ? "opacity-0 pointer-events-none"
                : absOffset === 2
                ? "opacity-0 lg:opacity-75 xl:opacity-90 xl:hover:opacity-100"
                : isCenter
                ? "opacity-100"
                : "opacity-85 hover:opacity-100";

              return (
                <div
                  key={`desktop-${product.id}`}
                  style={{
                    transform: getDesktopTransform(index, offset),
                  }}
                  className={`absolute top-0 left-1/2 w-[270px] lg:w-[290px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${zClass} ${visibilityOpacity}`}
                >
                  <SpotlightCard
                    product={product}
                    index={index}
                    isCenter={isCenter}
                    labels={labels}
                    onFocus={() => setActiveIndex(index)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {count > 1 && (
          <button
            type="button"
            onClick={next}
            aria-label="Next product"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#450A0A]/85 border border-white/25 hover:border-white text-white shadow-xl transition-all cursor-pointer z-40 absolute right-1 lg:right-3 top-1/2 -translate-y-1/2 backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Keep reference for spacer product name */}
      <span className="sr-only">{spacerProduct.name}</span>

      {/* Mobile Prev/Next + Pagination Dots */}
      {count > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous product"
            className="sm:hidden w-9 h-9 rounded-full bg-white/10 border border-white/25 text-white flex items-center justify-center shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {products.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Pilih ${p.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === safeActive
                    ? "w-7 bg-white shadow-sm"
                    : "w-2 bg-white/35 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next product"
            className="sm:hidden w-9 h-9 rounded-full bg-white/10 border border-white/25 text-white flex items-center justify-center shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function SpotlightCard({
  product,
  isCenter,
  labels,
  onFocus,
}: {
  product: LocalizedProduct;
  index: number;
  isCenter: boolean;
  labels: ProductsSpotlightShowcaseProps["labels"];
  onFocus: () => void;
}) {
  const primaryImage = product.images[0];
  const hasDiscount = product.discountPercent > 0 && product.priceIdr != null;
  const topBadge = hasDiscount
    ? `-${product.discountPercent}%`
    : product.promoLabel || (product.featured ? labels.featuredBadge : "");
  const dotCount = Math.min(Math.max(product.images.length, 1), 3);

  return (
    <article
      onClick={!isCenter ? onFocus : undefined}
      className={`group rounded-[24px] p-1.5 backdrop-blur-md border overflow-hidden flex flex-col transition-all duration-500 ${
        isCenter
          ? "bg-gradient-to-b from-[#5C0E0E]/95 to-[#3B0707]/98 border-[#FCA5A5]/75 ring-1 ring-white/25 shadow-[0_28px_65px_-12px_rgba(69,10,10,0.65)]"
          : "bg-gradient-to-b from-[#450A0A]/92 to-[#2E0606]/95 border-white/15 hover:border-white/30 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] cursor-pointer"
      }`}
    >
      {/* Media Frame with smooth rounded corners on all four edges */}
      <Link
        href={{ pathname: "/produk/[slug]", params: { slug: product.slug } }}
        onClick={(e) => {
          if (!isCenter) {
            e.preventDefault();
            onFocus();
          }
        }}
        className="relative aspect-[4/5] rounded-[18px] bg-[#2D0606] overflow-hidden block"
      >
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
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 text-white text-[11px] font-[family-name:var(--font-mono)]">
              <Play className="w-3 h-3 fill-current" />
              {labels.videoTab}
            </span>
          </>
        ) : (
          <div className="w-full h-full bg-[#3B0707] flex flex-col items-center justify-center p-6 text-center">
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FCA5A5]">
              {product.categoryName}
            </span>
            <span className="text-xs text-red-100/70 mt-1.5">
              {labels.noImage}
            </span>
          </div>
        )}

        {topBadge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-red-grad border border-white/25 text-white font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider shadow-md">
            {topBadge}
          </span>
        )}
      </Link>

      {/* Subtle Photo Indicators */}
      <div className="flex items-center justify-center gap-1.5 pt-3">
        {Array.from({ length: dotCount }).map((_, dIdx) => (
          <span
            key={dIdx}
            className={`h-1 rounded-full transition-colors ${
              dIdx === 0 ? "w-3 bg-[#FCA5A5]" : "w-1.5 bg-white/25"
            }`}
          />
        ))}
      </div>

      {/* Card Body */}
      <div className="px-3.5 pt-2.5 pb-3.5 flex-1 flex flex-col justify-between gap-3.5">
        <div className="space-y-1.5">
          <span className="block font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[#FCA5A5]">
            {product.categoryName}
          </span>

          <Link
            href={{ pathname: "/produk/[slug]", params: { slug: product.slug } }}
            onClick={(e) => {
              if (!isCenter) {
                e.preventDefault();
                onFocus();
              }
            }}
            className="block font-[family-name:var(--font-display)] font-bold text-base sm:text-[17px] text-white leading-snug group-hover:text-[#FCA5A5] transition-colors line-clamp-2"
          >
            {product.name}
          </Link>

          {(product.shortDesc || product.description) && (
            <p className="text-xs text-red-100/75 line-clamp-2 leading-relaxed">
              {product.shortDesc || product.description}
            </p>
          )}
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-2.5">
          <div className="min-w-0">
            {product.finalPriceIdr != null ? (
              <div className="flex flex-wrap items-baseline gap-x-1.5">
                <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-white">
                  {formatRupiah(product.finalPriceIdr)}
                </span>
                <span className="text-[11px] text-red-100/70">
                  {labels.perPcs}
                </span>
              </div>
            ) : (
              <span className="block text-xs font-semibold text-white">
                {labels.priceOnRequest}
              </span>
            )}
            {product.moq && (
              <span className="block text-[11px] text-red-100/65 truncate mt-0.5">
                {labels.moqLabel} {product.moq}
              </span>
            )}
          </div>

          {isCenter ? (
            <Link
              href={{
                pathname: "/produk/[slug]",
                params: { slug: product.slug },
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-grad border border-white/25 hover:opacity-95 text-white text-xs font-semibold shrink-0 shadow-md transition-opacity"
            >
              <span>{labels.viewDetailShort}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <Link
              href={{
                pathname: "/produk/[slug]",
                params: { slug: product.slug },
              }}
              aria-label={labels.viewDetailShort}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-grad border border-white/20 text-white/90 hover:text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
