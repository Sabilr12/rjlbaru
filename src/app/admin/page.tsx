import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminNav from "@/components/admin/AdminNav";
import AdminDeleteProductButton from "@/components/admin/AdminDeleteProductButton";
import { Plus, Pencil, Search, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; category?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const statusFilter = typeof sp.status === "string" ? sp.status : "all";
  const categoryFilter = typeof sp.category === "string" ? sp.category : "all";

  const where: Record<string, unknown> = {};
  if (statusFilter !== "all") where.status = statusFilter;
  if (categoryFilter !== "all") where.categoryId = categoryFilter;
  if (q) {
    where.OR = [
      { nameId: { contains: q } },
      { nameEn: { contains: q } },
      { fabric: { contains: q } },
    ];
  }

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: [{ updatedAt: "desc" }],
      include: {
        category: true,
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div>
      <AdminNav userEmail={session.email} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#11161C]">
              Kelola Katalog Produk
            </h1>
            <p className="text-sm text-[#52606D] mt-0.5">
              Total {products.length} produk ditampilkan
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold"
          >
            <Plus className="w-4 h-4" />
            Tambah Produk
          </Link>
        </div>

        {/* Filters */}
        <form
          method="GET"
          className="rounded-xl border border-[#CBD5E1] bg-white p-4 flex flex-wrap items-center gap-3"
        >
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#52606D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Cari nama produk atau bahan..."
              className="w-full pl-9 pr-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
          <select
            name="category"
            defaultValue={categoryFilter}
            className="px-3 py-2 rounded-md border border-[#CBD5E1] text-sm bg-white"
          >
            <option value="all">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameId}
              </option>
            ))}
          </select>
          <select
            name="status"
            defaultValue={statusFilter}
            className="px-3 py-2 rounded-md border border-[#CBD5E1] text-sm bg-white"
          >
            <option value="all">Semua Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-red-grad text-white text-sm font-medium cursor-pointer"
          >
            Filter
          </button>
        </form>

        {/* Products Table */}
        <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E4E8] text-xs font-[family-name:var(--font-mono)] uppercase text-[#52606D]">
                  <th className="px-4 py-3">Produk</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Diubah</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E4E8]">
                {products.map((p) => {
                  const thumb = p.images[0]?.url;
                  return (
                    <tr key={p.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded border border-[#E2E4E8] bg-[#7F1D1D] overflow-hidden shrink-0 flex items-center justify-center">
                            {thumb ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={thumb}
                                alt={p.nameId}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span
                                className="w-5 h-5 rounded-full border border-white/30"
                                style={{ backgroundColor: p.default3DColor }}
                              />
                            )}
                          </div>
                          <div>
                            <div className="font-semibold text-[#11161C]">
                              {p.nameId}
                            </div>
                            <div className="text-xs text-[#52606D]">
                              {[
                                p.fabric || p.gsm,
                                p.moq ? `MOQ ${p.moq}` : "",
                                p.priceIdr != null
                                  ? `Rp ${Math.round(
                                      p.priceIdr * (1 - p.discountPercent / 100)
                                    ).toLocaleString("id-ID")}${
                                      p.discountPercent > 0
                                        ? ` (-${p.discountPercent}%)`
                                        : ""
                                    }`
                                  : "",
                              ]
                                .filter(Boolean)
                                .join(" · ") || p.category.nameId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#334155]">
                        {p.category.nameId}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold uppercase ${
                            p.status === "published"
                              ? "bg-emerald-100 text-emerald-800"
                              : p.status === "draft"
                              ? "bg-slate-100 text-slate-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs font-[family-name:var(--font-mono)] text-[#52606D]">
                        {new Date(p.updatedAt).toLocaleDateString("id-ID")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          {p.status === "published" && (
                            <a
                              href={`/id/produk/${p.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Lihat di situs publik"
                              className="p-1.5 rounded border border-transparent hover:border-[#CBD5E1] text-[#52606D]"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <Link
                            href={`/admin/products/${p.id}`}
                            title="Edit produk"
                            className="p-1.5 rounded border border-transparent hover:border-[#CBD5E1] text-[#11161C]"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <AdminDeleteProductButton id={p.id} name={p.nameId} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {products.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-[#52606D]"
                    >
                      Belum ada produk yang cocok.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
