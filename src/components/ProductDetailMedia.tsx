"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Video as VideoIcon } from "lucide-react";

interface ProductDetailMediaProps {
  images: Array<{ id: string; url: string; alt: string; isPrimary: boolean }>;
  videoUrl?: string;
  videoTabLabel?: string;
  photoTabLabel: string;
  noImageLabel: string;
  badgeLabel?: string;
}

/**
 * Displays product photos and optional video on the public product detail page.
 */
export default function ProductDetailMedia({
  images,
  videoUrl = "",
  videoTabLabel = "Video",
  photoTabLabel,
  noImageLabel,
  badgeLabel,
}: ProductDetailMediaProps) {
  const hasPhotos = images.length > 0;
  const hasVideo = videoUrl.length > 0;
  const [mode, setMode] = useState<"photos" | "video">(
    hasPhotos ? "photos" : hasVideo ? "video" : "photos"
  );
  const showTabs = hasPhotos && hasVideo;
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  return (
    <div className="space-y-3">
      {showTabs && (
        <div className="inline-flex flex-wrap rounded-full border border-[#FECACA] bg-white p-1 gap-1 shadow-xs">
          <button
            type="button"
            onClick={() => setMode("photos")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === "photos"
                ? "bg-red-grad text-white shadow-xs"
                : "text-[#52606D] hover:text-[#11161C]"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            {photoTabLabel} ({images.length})
          </button>
          <button
            type="button"
            onClick={() => setMode("video")}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              mode === "video"
                ? "bg-red-grad text-white shadow-xs"
                : "text-[#52606D] hover:text-[#11161C]"
            }`}
          >
            <VideoIcon className="w-3.5 h-3.5" />
            {videoTabLabel}
          </button>
        </div>
      )}

      {mode === "video" && hasVideo ? (
        <div className="rounded-2xl border border-[#E2E4E8] bg-white p-2 shadow-sm">
          <div className="aspect-video rounded-xl bg-black overflow-hidden">
            <video
              src={videoUrl}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      ) : hasPhotos ? (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-[#E2E4E8] bg-white p-2 shadow-[0_20px_50px_-20px_rgba(17,22,28,0.16)]">
            <div className="relative rounded-xl bg-[#F8FAFC] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[activeImgIndex]?.url || images[0].url}
                alt={images[activeImgIndex]?.alt || ""}
                className="w-full h-auto block"
              />
              {badgeLabel && (
                <span className="absolute top-3.5 right-3.5 px-3.5 py-1.5 rounded-xl bg-[#7F1D1D]/90 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold shadow-md">
                  {badgeLabel}
                </span>
              )}
            </div>
          </div>
          {images.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-16 sm:w-20 aspect-[4/3] rounded-xl border bg-white overflow-hidden cursor-pointer transition-all p-0.5 ${
                    idx === activeImgIndex
                      ? "border-[#B91C1C] ring-2 ring-[#B91C1C]/30 shadow-xs"
                      : "border-[#E2E4E8] opacity-70 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover object-[50%_20%] rounded-lg"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="aspect-[4/3] rounded-2xl border border-[#7F1D1D] bg-dark-grid flex flex-col items-center justify-center p-8 text-center text-red-100/80">
          <ImageIcon className="w-10 h-10 text-[#FCA5A5] mb-2" />
          <p className="text-sm">{noImageLabel}</p>
        </div>
      )}
    </div>
  );
}
