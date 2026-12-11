import React from "react";
import { unstable_noStore as noStore } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminNav from "@/components/admin/AdminNav";
import AdminCategoriesManager from "@/components/admin/AdminCategoriesManager";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  noStore();
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { nameId: "asc" }],
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <AdminNav userEmail={session.email} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#11161C]">
            Kelola Kategori Produk
          </h1>
          <p className="text-sm text-[#52606D]">
            Hanya kategori yang ditandai &quot;Tampil di Beranda&quot; yang akan muncul di etalase beranda.
          </p>
        </div>
        <AdminCategoriesManager categories={categories} />
      </main>
    </div>
  );
}
