"use client";

import React, { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { LocalizedCategory } from "@/lib/catalog";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FeaturedCategoryCarouselProps {
  categories: LocalizedCategory[];
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  itemsUnit: string;
}

/**
 * Clean editorial horizontal category showcase with top-right prev/next arrows,
 * full-bleed rounded photo cards, bottom gradient overlay, and pill CTA button.
 */
export default function FeaturedCategoryCarousel({
  categories,
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  itemsUnit,
}: FeaturedCategoryCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(categories.length > 3);

  if (categories.length === 0) return null;

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 280);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      {/* Header Row with Top-Right Circular Arrows */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2.5">
            <span className="w-7 h-[1.5px] bg-[#B91C1C]" />
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B91C1C]">
              {eyebrow}
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#11161C] tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[#52606D] mt-1.5">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-end shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            disabled={!canScrollPrev}
            aria-label="Previous categories"
            className="w-10 h-10 rounded-full border border-[#FECACA] bg-white hover:bg-red-grad hover:text-white hover:border-[#991B1B] text-[#11161C] disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#11161C] disabled:hover:border-[#FECACA] flex items-center justify-center shadow-2xs transition-all cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            disabled={!canScrollNext}
            aria-label="Next categories"
            className="w-10 h-10 rounded-full border border-[#FECACA] bg-white hover:bg-red-grad hover:text-white hover:border-[#991B1B] text-[#11161C] disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#11161C] disabled:hover:border-[#FECACA] flex items-center justify-center shadow-2xs transition-all cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Editorial Photo Cards */}
      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={{ pathname: "/produk", query: { category: cat.slug } }}
            className="group relative snap-start shrink-0 w-[82%] sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)] aspect-[4/5] rounded-2xl overflow-hidden bg-[#1F0606] shadow-[0_18px_40px_-18px_rgba(17,22,28,0.28)]"
          >
            {/* Full-Bleed Category Cover Image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cat.coverImageUrl}
              alt={cat.name}
              className="w-full h-full object-cover object-[50%_20%] group-hover:scale-[1.04] transition-transform duration-700"
            />

            {/* Subtle Bottom Scrim for Sharp White Overlay Text */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Bottom-Left Overlay Content */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 space-y-2">
              {cat.productCount > 0 && (
                <p className="text-xs font-medium text-white/85">
                  {cat.productCount} {itemsUnit}
                </p>
              )}

              <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-2xl font-bold text-white leading-snug tracking-tight">
                {cat.name}
              </h3>

              <div className="pt-1">
                <span className="inline-flex items-center px-5 py-2 rounded-full bg-white text-[#11161C] group-hover:bg-red-grad group-hover:text-white text-xs font-bold shadow-md transition-all">
                  {ctaLabel}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
