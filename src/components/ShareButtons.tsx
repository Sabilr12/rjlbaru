"use client";

import React, { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { SocialIcon } from "./SocialIcons";

interface ShareButtonsProps {
  title: string;
  url: string;
  shareTitleLabel: string;
  copyLabel: string;
  copiedLabel: string;
}

export default function ShareButtons({
  title,
  url,
  shareTitleLabel,
  copyLabel,
  copiedLabel,
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`;
  const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  return (
    <div className="pt-4 border-t border-[#E2E4E8]">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#52606D] mb-2.5 flex items-center gap-1.5">
        <Share2 className="w-3.5 h-3.5 text-[#DC2626]" />
        {shareTitleLabel}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={whatsappShare}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E4E8] bg-white hover:border-[#16A34A] hover:text-[#15803D] text-xs font-medium text-[#11161C] transition-colors"
        >
          <SocialIcon id="whatsapp" className="w-3.5 h-3.5 text-[#16A34A]" />
          WhatsApp
        </a>
        <a
          href={facebookShare}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E4E8] bg-white hover:border-[#1877F2] hover:text-[#1877F2] text-xs font-medium text-[#11161C] transition-colors"
        >
          <SocialIcon id="facebook" className="w-3.5 h-3.5 text-[#1877F2]" />
          Facebook
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E4E8] bg-white hover:border-[#11161C] text-xs font-medium text-[#11161C] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              {copiedLabel}
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5" />
              {copyLabel}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
