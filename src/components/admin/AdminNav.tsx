"use client";

import BrandLogo from "@/components/BrandLogo";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Package,
  FolderTree,
  Users,
  Image as ImageIcon,
  ExternalLink,
  LogOut,
} from "lucide-react";

export default function AdminNav({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const links = [
    { href: "/admin", label: "Produk", icon: Package },
    { href: "/admin/categories", label: "Kategori", icon: FolderTree },
    { href: "/admin/clients", label: "Client", icon: Users },
    { href: "/admin/hero", label: "Foto Hero", icon: ImageIcon },
  ];

  return (
    <header className="bg-red-grad text-white border-b border-[#991B1B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 sm:gap-6 min-w-0 flex-1">
          <Link href="/admin" className="flex items-center gap-2 shrink-0">
            <BrandLogo className="w-9 h-9" />
            <span className="hidden sm:inline font-[family-name:var(--font-display)] font-bold text-sm sm:text-base">
              RJL Admin
            </span>
          </Link>

          <nav className="flex items-center gap-1 overflow-x-auto">
            {links.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin" || pathname.startsWith("/admin/products")
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-[#DC2626] text-white"
                      : "text-red-100 hover:text-white hover:bg-[#991B1B]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-xs font-[family-name:var(--font-mono)] text-red-200">
            {userEmail}
          </span>
          <Link
            href="/id"
            target="_blank"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#B91C1C] text-xs text-red-50 hover:border-slate-400"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lihat Situs</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#B91C1C] hover:border-red-400 text-xs text-red-50 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
}
