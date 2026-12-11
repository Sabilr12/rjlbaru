"use client";

import BrandLogo from "./BrandLogo";
import React, { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { getSocialLinks } from "@/lib/site-config";
import { SocialIcon } from "./SocialIcons";

export default function SiteHeader() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  const isHome = pathname === "/";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    lastScrollY.current = Math.max(window.scrollY, 0);

    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      setIsScrolled(currentY > 24);

      if (currentY <= 80) {
        setIsHeaderVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) < 8) return;

      if (delta > 0) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const socialLinks = getSocialLinks();

  const switchLocale = (targetLocale: "id" | "en") => {
    if (targetLocale === locale) return;
    // Keep user on the equivalent page when switching language
    const slug = typeof params?.slug === "string" ? params.slug : undefined;
    if (pathname === "/produk/[slug]" && slug) {
      router.replace({ pathname: "/produk/[slug]", params: { slug } }, { locale: targetLocale });
    } else {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      router.replace(pathname as any, { locale: targetLocale });
    }
    setMobileOpen(false);
  };

  const navItems = [
    { href: "/" as const, label: t("nav.home") },
    { href: "/produk" as const, label: t("nav.products") },
    { href: "/standar-bahan" as const, label: t("nav.standards") },
    { href: "/klien" as const, label: t("nav.clients") },
    { href: "/tentang-kami" as const, label: t("nav.about") },
    { href: "/kontak" as const, label: t("nav.contact") },
  ];

  return (
    <header
      className={`sticky top-0 z-40 text-white transition-[transform,background-color,border-color] duration-200 ease-out will-change-transform ${
        isHome ? "-mb-[72px]" : ""
      } ${
        isHeaderVisible || mobileOpen ? "translate-y-0" : "-translate-y-full"
      } ${
        isHome && !isScrolled && !mobileOpen
          ? "bg-transparent border-b border-transparent [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]"
          : "bg-gradient-to-r from-[#450A0A]/95 via-[#7F1D1D]/95 to-[#450A0A]/95 backdrop-blur-md border-b border-white/15 shadow-[0_8px_28px_rgba(0,0,0,0.28)]"
      }`}
    >
      {/* Main Single-Row Corporate Header */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-3 sm:gap-4">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 flex-1 lg:flex-initial">
          <BrandLogo className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white p-0.5 shadow-sm shrink-0" />
          <span className="font-[family-name:var(--font-display)] font-bold text-[13px] leading-tight sm:text-base tracking-tight text-white line-clamp-2 sm:line-clamp-none">
            {t("brand.name")}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 flex-1">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${active
                    ? "text-white font-semibold after:absolute after:bottom-0 after:inset-x-3 after:h-0.5 after:rounded-full after:bg-[#EF4444]"
                    : "text-white/80 hover:text-white"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            href="/produk"
            className="inline-flex items-center px-4 py-2 rounded-lg border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors whitespace-nowrap"
          >
            {t("nav.catalogBtn")}
          </Link>

          {/* Compact ID | EN Switcher */}
          <div
            className="inline-flex items-center rounded-md border border-white/20 bg-black/25 p-0.5 font-[family-name:var(--font-mono)] text-[11px]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => switchLocale("id")}
              className={`px-2 py-1 rounded-sm transition-colors cursor-pointer ${locale === "id"
                  ? "bg-white text-[#7F1D1D] font-bold"
                  : "text-white/75 hover:text-white"
                }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={`px-2 py-1 rounded-sm transition-colors cursor-pointer ${locale === "en"
                  ? "bg-white text-[#7F1D1D] font-bold"
                  : "text-white/75 hover:text-white"
                }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-md border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/15 bg-[#450A0A] px-4 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] max-h-[calc(100dvh-72px)] overflow-y-auto space-y-1.5">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/15 text-white font-semibold border-l-2 border-[#EF4444]"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-white/15 flex flex-col gap-2">
            <Link
              href="/produk"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-white/30 bg-white/10 text-white text-sm font-medium"
            >
              {t("nav.catalogBtn")}
            </Link>
            <div className="flex items-center justify-between pt-2 px-1">
              {socialLinks.length > 0 && (
                <div className="flex items-center gap-3">
                  {socialLinks.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-200 hover:text-white"
                      aria-label={soc.label}
                    >
                      <SocialIcon id={soc.id} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
              <div
                className="inline-flex items-center rounded border border-white/20 bg-black/25 p-0.5 font-[family-name:var(--font-mono)] text-[11px]"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => switchLocale("id")}
                  className={`px-2 py-0.5 rounded-sm cursor-pointer ${locale === "id" ? "bg-white text-[#7F1D1D] font-bold" : "text-white/75"}`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => switchLocale("en")}
                  className={`px-2 py-0.5 rounded-sm cursor-pointer ${locale === "en" ? "bg-white text-[#7F1D1D] font-bold" : "text-white/75"}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}