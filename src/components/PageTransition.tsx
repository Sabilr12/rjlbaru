"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Lightweight page transition + instant click progress bar.
 * Shows immediate feedback when clicking internal links and runs a snappy
 * CSS enter animation without unmounting/remounting the React subtree.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const contentRef = useRef<HTMLDivElement>(null);
  const [navigating, setNavigating] = useState(false);

  // Instant visual feedback as soon as any internal route link is clicked
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        if (
          dest.pathname === window.location.pathname &&
          dest.search === window.location.search
        ) {
          return;
        }
        setNavigating(true);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  // Safety fallback if navigation is cancelled or stalls
  useEffect(() => {
    if (!navigating) return;
    const timeout = window.setTimeout(() => setNavigating(false), 4000);
    return () => window.clearTimeout(timeout);
  }, [navigating]);

  // Snappy route-enter animation without React key remounting
  useEffect(() => {
    setNavigating(false);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = contentRef.current;
    if (!el) return;

    el.classList.remove("animate-page-enter");
    void el.offsetWidth;
    el.classList.add("animate-page-enter");

    const timer = window.setTimeout(() => {
      el.classList.remove("animate-page-enter");
    }, 320);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {navigating && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-gradient-to-r from-[#991B1B] via-[#EF4444] to-[#FCA5A5] animate-route-pending"
        />
      )}
      <div ref={contentRef}>{children}</div>
    </>
  );
}
