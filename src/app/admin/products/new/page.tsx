import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminNav from "@/components/admin/AdminNav";
import AdminProductForm from "@/components/admin/AdminProductForm";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminNewProductPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { nameId: "asc" }],
  });

  return (
    <div>
      <AdminNav userEmail={session.email} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#52606D] hover:text-[#11161C]"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
        </div>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#11161C]">
          Tambah Produk Baru
        </h1>
        <AdminProductForm categories={categories} />
      </main>
    </div>
  );
}
