"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface HeroSlide {
  src: string;
  alt: string;
}

/**
 * Slider hero dengan efek transisi crossfade + subtle zoom (Ken Burns)
 * dan dukungan swipe di perangkat sentuh, tombol panah, titik indikator, serta auto-play.
 */
export default function HeroSlider({
  slides,
  children,
  intervalMs = 6000,
}: {
  slides: HeroSlide[];
  children?: React.ReactNode;
  intervalMs?: number;
}) {
  const touchStartX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (i: number) => {
      const next = (i + slides.length) % slides.length;
      setIndex(next);
    },
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = window.setInterval(() => goTo(index + 1), intervalMs);
    return () => window.clearInterval(id);
  }, [index, paused, goTo, intervalMs, slides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setPaused(false);
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      goTo(diff > 0 ? index + 1 : index - 1);
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative overflow-hidden min-h-[540px] h-[76svh] max-h-[660px] sm:h-[620px] lg:h-[680px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
    >
      {/* Stacked slides with smooth crossfade + subtle scale zoom transition */}
      {slides.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.src}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              active ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.src}
              alt={s.alt}
              draggable={false}
              loading={i === 0 ? "eager" : "lazy"}
              className={`w-full h-full object-cover object-[54%_20%] sm:object-center select-none transition-transform duration-[6000ms] ease-out ${
                active ? "scale-100" : "scale-[1.06]"
              }`}
            />
          </div>
        );
      })}

      {/* Natural soft left & top vignette so transparent navbar and left text remain readable */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/40 to-black/15 sm:from-black/60 sm:via-black/25 sm:via-45% sm:to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent via-25% to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

      {/* Main Content */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="h-full max-w-screen-2xl mx-auto px-5 sm:px-10 lg:px-16 pt-20 pb-14 flex items-center">
          <div className="pointer-events-auto max-w-xl">{children}</div>
        </div>
      </div>

      {/* Centered Minimal Pagination Controls (arrows + dots only, subtle/faint) */}
      {slides.length > 1 && (
        <div className="absolute bottom-4 inset-x-0 z-20 pointer-events-none flex justify-center">
          <div className="pointer-events-auto flex items-center gap-2 bg-black/15 hover:bg-black/30 backdrop-blur-[2px] border border-white/10 rounded-full px-3 py-1.5 opacity-75 sm:opacity-60 hover:opacity-100 transition-all">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Sebelumnya"
              className="p-1 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1 rounded-full transition-all cursor-pointer ${
                    i === index
                      ? "w-6 bg-white/80"
                      : "w-1.5 bg-white/35 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Berikutnya"
              className="p-1 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
