import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { safeJsonParse, type ProductColorOption } from "@/lib/site-config";
import AdminNav from "@/components/admin/AdminNav";
import AdminProductForm from "@/components/admin/AdminProductForm";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: { images: { orderBy: [{ sortOrder: "asc" }] } },
    }),
    prisma.category.findMany({
      orderBy: [{ sortOrder: "asc" }, { nameId: "asc" }],
    }),
  ]);

  if (!product) notFound();

  const initial = {
    id: product.id,
    slug: product.slug,
    categoryId: product.categoryId,
    nameId: product.nameId,
    nameEn: product.nameEn,
    shortDescId: product.shortDescId,
    shortDescEn: product.shortDescEn,
    descriptionId: product.descriptionId,
    descriptionEn: product.descriptionEn,
    fabric: product.fabric,
    gsm: product.gsm,
    standardCode: product.standardCode,
    colors: safeJsonParse<ProductColorOption[]>(product.colorsJson, []),
    sizes: safeJsonParse<string[]>(product.sizesJson, []),
    featuresId: safeJsonParse<string[]>(product.featuresIdJson, []),
    featuresEn: safeJsonParse<string[]>(product.featuresEnJson, []),
    moq: product.moq,
    leadTimeId: product.leadTimeId,
    leadTimeEn: product.leadTimeEn,
    customOptionsId: product.customOptionsId,
    customOptionsEn: product.customOptionsEn,
    priceIdr: product.priceIdr ?? null,
    discountPercent: product.discountPercent,
    promoLabel: product.promoLabel,
    videoUrl: product.videoUrl,
    show3D: product.show3D,
    default3DColor: product.default3DColor,
    status: product.status as "draft" | "published" | "archived",
    featured: product.featured,
    images: product.images.map((img) => ({
      url: img.url,
      altId: img.altId,
      altEn: img.altEn,
      sortOrder: img.sortOrder,
      isPrimary: img.isPrimary,
    })),
  };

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
          Edit Produk: {product.nameId}
        </h1>
        <AdminProductForm categories={categories} initial={initial} />
      </main>
    </div>
  );
}
