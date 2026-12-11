import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { ensureHeroSlidesSeeded } from "@/lib/catalog";
import AdminNav from "@/components/admin/AdminNav";
import AdminHeroManager from "@/components/admin/AdminHeroManager";

export const dynamic = "force-dynamic";

export default async function AdminHeroPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const slides = await ensureHeroSlidesSeeded();

  return (
    <div>
      <AdminNav userEmail={session.email} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#11161C]">
            Kelola Foto Hero Beranda
          </h1>
          <p className="text-sm text-[#52606D] mt-0.5">
            Ganti, tambah, hapus, atau atur urutan foto latar slider di halaman
            utama website.
          </p>
        </div>

        <AdminHeroManager initialSlides={slides} />
      </main>
    </div>
  );
}
