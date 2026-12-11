"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, EyeOff, Plus, Trash2 } from "lucide-react";

interface CategoryRow {
  id: string;
  slug: string;
  nameId: string;
  nameEn: string;
  sortOrder: number;
  showOnHome: boolean;
  _count: { products: number };
}

export default function AdminCategoriesManager({
  categories,
}: {
  categories: CategoryRow[];
}) {
  const router = useRouter();
  const [slug, setSlug] = useState("");
  const [nameId, setNameId] = useState("");
  const [sortOrder, setSortOrder] = useState(categories.length + 1);
  const [showOnHome, setShowOnHome] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, nameId, nameEn: "", sortOrder, showOnHome }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menambah kategori.");
      setSlug("");
      setNameId("");
      setShowOnHome(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleHome = async (cat: CategoryRow) => {
    setTogglingId(cat.id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/categories/${cat.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ showOnHome: !cat.showOnHome }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal mengubah status beranda.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus kategori "${name}"?`)) return;
    setError(null);
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Gagal menghapus kategori.");
      return;
    }
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="rounded-xl border border-[#CBD5E1] bg-white p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold mb-1">Nama Kategori *</label>
            <input
              type="text"
              required
              value={nameId}
              onChange={(e) => {
                const val = e.target.value;
                setNameId(val);
                if (!slug) {
                  setSlug(
                    val
                      .toLowerCase()
                      .trim()
                      .replace(/[^a-z0-9\s-]/g, "")
                      .replace(/\s+/g, "-")
                  );
                }
              }}
              placeholder="Sepatu Safety"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Slug URL *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) =>
                setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))
              }
              placeholder="sepatu-safety"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm font-[family-name:var(--font-mono)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Urutan</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Tambah
          </button>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-[#334155] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showOnHome}
            onChange={(e) => setShowOnHome(e.target.checked)}
            className="w-4 h-4 accent-[#B91C1C] rounded cursor-pointer"
          />
          <span>Tampilkan langsung kategori ini di halaman Beranda</span>
        </label>
      </form>

      <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E2E4E8] text-xs font-[family-name:var(--font-mono)] uppercase text-[#52606D]">
              <th className="px-4 py-3">Urutan</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Nama Kategori</th>
              <th className="px-4 py-3">Produk</th>
              <th className="px-4 py-3">Tampil di Beranda</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E4E8]">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-[family-name:var(--font-mono)]">
                  {c.sortOrder}
                </td>
                <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-xs">
                  {c.slug}
                </td>
                <td className="px-4 py-3 font-medium">{c.nameId}</td>
                <td className="px-4 py-3">{c._count.products}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    disabled={togglingId === c.id}
                    onClick={() => handleToggleHome(c)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-50 ${
                      c.showOnHome
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                        : "bg-slate-50 border-[#CBD5E1] text-[#64748B] hover:border-[#94A3B8]"
                    }`}
                  >
                    {c.showOnHome ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Tampil</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Disembunyikan</span>
                      </>
                    )}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(c.id, c.nameId)}
                    className="p-1.5 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
