"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Save,
  Upload,
  Trash2,
  ArrowUp,
  ArrowDown,
  Star,
  ExternalLink,
  Plus,
  Video as VideoIcon,
  BadgePercent,
} from "lucide-react";

interface CategoryOption {
  id: string;
  nameId: string;
  nameEn: string;
}

export interface ProductImageItem {
  url: string;
  altId: string;
  altEn: string;
  sortOrder: number;
  isPrimary: boolean;
}

export interface ProductFormInitial {
  id?: string;
  slug: string;
  categoryId: string;
  nameId: string;
  nameEn: string;
  shortDescId: string;
  shortDescEn: string;
  descriptionId: string;
  descriptionEn: string;
  fabric: string;
  gsm: string;
  standardCode: string;
  colors: Array<{ name: string; hex: string }>;
  sizes: string[];
  featuresId: string[];
  featuresEn: string[];
  moq: string;
  leadTimeId: string;
  leadTimeEn: string;
  customOptionsId: string;
  customOptionsEn: string;
  priceIdr?: number | null;
  discountPercent?: number;
  promoLabel?: string;
  videoUrl?: string;
  show3D: boolean;
  default3DColor: string;
  status: "draft" | "published" | "archived";
  featured: boolean;
  images: ProductImageItem[];
}

const formatRupiah = (n: number) =>
  "Rp " + Math.round(n).toLocaleString("id-ID");

const ALL_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function AdminProductForm({
  categories,
  initial,
}: {
  categories: CategoryOption[];
  initial?: ProductFormInitial;
}) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [categoryId, setCategoryId] = useState(
    initial?.categoryId || categories[0]?.id || ""
  );
  const [nameId, setNameId] = useState(initial?.nameId || "");
  const [descriptionId, setDescriptionId] = useState(
    initial?.descriptionId || ""
  );
  const [fabric, setFabric] = useState(initial?.fabric || "");
  const [standardCode, setStandardCode] = useState(initial?.standardCode || "");
  const [moq, setMoq] = useState(initial?.moq || "");
  const [leadTimeId, setLeadTimeId] = useState(initial?.leadTimeId || "");
  const [customOptionsId, setCustomOptionsId] = useState(
    initial?.customOptionsId || ""
  );
  const [colors, setColors] = useState<Array<{ name: string; hex: string }>>(
    initial?.colors || [{ name: "Safety Orange", hex: "#E85D04" }]
  );
  const [newColorName, setNewColorName] = useState("");
  const [newColorHex, setNewColorHex] = useState("#1B365D");

  const [sizes, setSizes] = useState<string[]>(initial?.sizes || ALL_SIZES);

  const [priceText, setPriceText] = useState(
    initial?.priceIdr != null ? String(initial.priceIdr) : ""
  );
  const [discountText, setDiscountText] = useState(
    initial?.discountPercent ? String(initial.discountPercent) : ""
  );
  const [promoLabel, setPromoLabel] = useState(initial?.promoLabel || "");
  const [videoUrl, setVideoUrl] = useState(initial?.videoUrl || "");
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const [status, setStatus] = useState<"draft" | "published" | "archived">(
    initial?.status || "published"
  );
  const [featured, setFeatured] = useState(initial?.featured ?? false);

  const [images, setImages] = useState<ProductImageItem[]>(initial?.images || []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    try {
      const uploaded: ProductImageItem[] = [];
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Upload foto gagal.");
        }
        uploaded.push({
          url: data.url,
          altId: nameId || file.name,
          altEn: nameId || file.name,
          sortOrder: images.length + uploaded.length,
          isPrimary: images.length === 0 && uploaded.length === 0,
        });
      }
      setImages((prev) => [...prev, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload gagal.");
    } finally {
      setUploading(false);
    }
  };

  const handleVideoUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingVideo(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "video");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload video gagal.");
      setVideoUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload video gagal.");
    } finally {
      setUploadingVideo(false);
    }
  };

  const priceNum = priceText.trim() === "" ? null : Number(priceText);
  const discountNum = Math.min(100, Math.max(0, Number(discountText) || 0));
  const finalPrice =
    priceNum != null && !Number.isNaN(priceNum)
      ? Math.round(priceNum * (1 - discountNum / 100))
      : null;

  const setPrimaryImage = (idx: number) => {
    setImages((prev) =>
      prev.map((img, i) => ({ ...img, isPrimary: i === idx }))
    );
  };

  const moveImage = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const copy = [...images];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setImages(copy.map((img, i) => ({ ...img, sortOrder: i })));
  };

  const removeImage = (idx: number) => {
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      if (next.length > 0 && !next.some((i) => i.isPrimary)) {
        next[0].isPrimary = true;
      }
      return next.map((img, i) => ({ ...img, sortOrder: i }));
    });
  };

  const toggleSize = (sz: string) => {
    setSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const addColor = () => {
    if (!newColorName.trim()) return;
    setColors((prev) => [
      ...prev,
      { name: newColorName.trim(), hex: newColorHex },
    ]);
    setNewColorName("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSavedNotice(null);

    try {
      const payload = {
        slug: initial?.slug || slugify(nameId),
        categoryId,
        nameId,
        nameEn: initial?.nameEn || "",
        shortDescId: initial?.shortDescId || "",
        shortDescEn: initial?.shortDescEn || "",
        descriptionId,
        descriptionEn: initial?.descriptionEn || "",
        fabric,
        gsm: initial?.gsm || "",
        standardCode,
        colors,
        sizes,
        featuresId: initial?.featuresId || [],
        featuresEn: initial?.featuresEn || [],
        moq,
        leadTimeId,
        leadTimeEn: initial?.leadTimeEn || "",
        customOptionsId,
        customOptionsEn: initial?.customOptionsEn || "",
        priceIdr: priceNum != null && !Number.isNaN(priceNum) ? priceNum : null,
        discountPercent: discountNum,
        promoLabel: promoLabel.trim(),
        videoUrl,
        show3D: false,
        default3DColor: initial?.default3DColor || "#E85D04",
        status,
        featured,
        images,
      };

      const url = isEdit
        ? `/api/admin/products/${initial?.id}`
        : "/api/admin/products";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan produk.");
      }

      if (!isEdit) {
        router.push(`/admin/products/${data.product.id}`);
        router.refresh();
      } else {
        setSavedNotice("Perubahan disimpan dan cache situs publik diperbarui.");
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      )}
      {savedNotice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 flex items-center justify-between">
          <span>{savedNotice}</span>
          {status === "published" && initial?.slug && (
            <div className="flex items-center gap-3 text-xs font-semibold">
              <a
                href={`/id/produk/${initial.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                Lihat ID <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={`/en/products/${initial.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                Lihat EN <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Informasi Produk (1x Input) */}
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-5">
        <div className="border-b border-[#E2E4E8] pb-3">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-base">
            Informasi Produk
          </h2>
          <p className="text-xs text-[#52606D] mt-0.5">
            Cukup isi sekali saja—pengalih bahasa ID/EN di halaman utama tetap bekerja otomatis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Nama Produk *
            </label>
            <input
              type="text"
              required
              value={nameId}
              onChange={(e) => setNameId(e.target.value)}
              placeholder="Contoh: Wearpack Coverall FRC Safety Orange"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Kategori *
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm bg-white"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nameId}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Deskripsi Lengkap
            </label>
            <textarea
              rows={4}
              value={descriptionId}
              onChange={(e) => setDescriptionId(e.target.value)}
              placeholder="Opsional — jelaskan kegunaan, kenyamanan bahan, dan keunggulan jahitan..."
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Estimasi Lead Time
              </label>
              <input
                type="text"
                value={leadTimeId}
                onChange={(e) => setLeadTimeId(e.target.value)}
                placeholder="Opsional, misal: 14–21 hari kerja"
                className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Opsi Kustomisasi
              </label>
              <input
                type="text"
                value={customOptionsId}
                onChange={(e) => setCustomOptionsId(e.target.value)}
                placeholder="Opsional, misal: Bordir logo perusahaan & nama"
                className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Harga & Promo */}
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-4">
        <div className="border-b border-[#E2E4E8] pb-3 flex items-center gap-2">
          <BadgePercent className="w-4 h-4 text-[#DC2626]" />
          <div>
            <h2 className="font-[family-name:var(--font-display)] font-bold text-base">
              Harga, Promo & Diskon
            </h2>
            <p className="text-xs text-[#52606D] mt-0.5">
              Kosongkan harga jika produk &quot;Harga sesuai permintaan&quot;
              (pembelian via WhatsApp).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Harga per pcs (Rp)
            </label>
            <input
              type="number"
              min={0}
              inputMode="numeric"
              value={priceText}
              onChange={(e) => setPriceText(e.target.value)}
              placeholder="350000"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm font-[family-name:var(--font-mono)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Diskon (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              inputMode="numeric"
              value={discountText}
              onChange={(e) => setDiscountText(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm font-[family-name:var(--font-mono)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Label Promo
            </label>
            <input
              type="text"
              value={promoLabel}
              onChange={(e) => setPromoLabel(e.target.value)}
              maxLength={60}
              placeholder="Promo Akhir Tahun"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
        </div>

        {finalPrice != null && (
          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E4E8] px-4 py-3 text-sm flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-xs text-[#52606D]">Tampil di website:</span>
            {discountNum > 0 && priceNum != null && (
              <span className="line-through text-[#52606D]">
                {formatRupiah(priceNum)}
              </span>
            )}
            <span className="font-bold text-[#B91C1C]">
              {formatRupiah(finalPrice)}
            </span>
            {discountNum > 0 && (
              <span className="px-2 py-0.5 rounded bg-[#DC2626] text-white text-[11px] font-semibold">
                -{discountNum}%
              </span>
            )}
          </div>
        )}
      </div>

      {/* Technical Specifications */}
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-5">
        <h2 className="font-[family-name:var(--font-display)] font-bold text-base">
          Spesifikasi Teknis
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Jenis Bahan
            </label>
            <input
              type="text"
              value={fabric}
              onChange={(e) => setFabric(e.target.value)}
              placeholder="Opsional, misal: FRC Cotton-Aramid Blend"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">MOQ</label>
            <input
              type="text"
              value={moq}
              onChange={(e) => setMoq(e.target.value)}
              placeholder="Opsional, misal: 24 pcs"
              className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5">
            Acuan Standar
          </label>
          <input
            type="text"
            value={standardCode}
            onChange={(e) => setStandardCode(e.target.value)}
            placeholder="NFPA 2112 / EN ISO 11612"
            className="w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
          />
        </div>

        {/* Sizes */}
        <div>
          <label className="block text-xs font-semibold mb-2">
            Ukuran Tersedia
          </label>
          <div className="flex flex-wrap gap-2">
            {ALL_SIZES.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={`px-3 py-1 rounded text-xs font-[family-name:var(--font-mono)] font-semibold border cursor-pointer ${
                  sizes.includes(sz)
                    ? "bg-red-grad text-white border-[#11161C]"
                    : "bg-white text-[#52606D] border-[#CBD5E1]"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div>
          <label className="block text-xs font-semibold mb-2">
            Pilihan Warna Produk
          </label>
          <div className="flex flex-wrap gap-2 mb-2.5">
            {colors.map((c, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] text-xs"
              >
                <span
                  style={{ backgroundColor: c.hex }}
                  className="w-3.5 h-3.5 rounded-full border border-black/15"
                />
                {c.name}
                <button
                  type="button"
                  onClick={() =>
                    setColors((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="color"
              value={newColorHex}
              onChange={(e) => setNewColorHex(e.target.value)}
              className="w-9 h-9 rounded border cursor-pointer"
            />
            <input
              type="text"
              value={newColorName}
              onChange={(e) => setNewColorName(e.target.value)}
              placeholder="Nama warna (mis. Offshore Navy)"
              className="px-3 py-1.5 rounded-md border border-[#CBD5E1] text-sm"
            />
            <button
              type="button"
              onClick={addColor}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#CBD5E1] hover:border-[#11161C] text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah Warna
            </button>
          </div>
        </div>
      </div>

      {/* Product Photos */}
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] font-bold text-base">
              Foto &amp; Video Produk
            </h2>
            <p className="text-xs text-[#52606D]">
              Opsional — boleh unggah foto, video, keduanya, atau lewati. Foto:
              JPEG/PNG/WebP maks. 5 MB. Video: MP4/WebM maks. 50 MB.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-red-grad hover:bg-[#991B1B] text-white text-xs font-semibold cursor-pointer">
            <Upload className="w-4 h-4" />
            {uploading ? "Mengunggah..." : "Unggah Foto"}
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => handleImageUpload(e.target.files)}
              className="hidden"
            />
          </label>
        </div>


        {/* Video */}
        <div className="rounded-lg border border-dashed border-[#CBD5E1] p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <VideoIcon className="w-4 h-4 text-[#DC2626]" />
              Video Produk
            </div>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#CBD5E1] hover:border-[#11161C] text-xs font-semibold cursor-pointer">
              <Upload className="w-4 h-4" />
              {uploadingVideo
                ? "Mengunggah video..."
                : videoUrl
                ? "Ganti Video"
                : "Unggah Video"}
              <input
                type="file"
                accept="video/mp4,video/webm"
                onChange={(e) => {
                  handleVideoUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
                className="hidden"
              />
            </label>
          </div>
          {videoUrl && (
            <div className="space-y-2">
              <video
                src={videoUrl}
                controls
                preload="metadata"
                className="w-full max-w-md rounded-lg bg-black aspect-video"
              />
              <button
                type="button"
                onClick={() => setVideoUrl("")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Hapus video
              </button>
            </div>
          )}
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <div
                key={img.url + idx}
                className={`rounded-lg border p-2 space-y-2 ${
                  img.isPrimary
                    ? "border-[#DC2626] ring-2 ring-[#DC2626]/25"
                    : "border-[#CBD5E1]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.url}
                  alt={img.altId}
                  className="w-full aspect-[4/5] object-cover object-[50%_20%] rounded"
                />
                <div className="flex items-center justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => setPrimaryImage(idx)}
                    title="Jadikan foto utama"
                    className={`p-1 rounded cursor-pointer ${
                      img.isPrimary
                        ? "text-[#DC2626]"
                        : "text-slate-400 hover:text-[#11161C]"
                    }`}
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveImage(idx, -1)}
                      className="p-1 text-slate-500 hover:text-[#11161C] cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(idx, 1)}
                      className="p-1 text-slate-500 hover:text-[#11161C] cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="p-1 text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Publish & Save */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      )}
      {savedNotice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 flex items-center justify-between">
          <span>{savedNotice}</span>
          {status === "published" && initial?.slug && (
            <div className="flex items-center gap-3 text-xs font-semibold">
              <a
                href={`/id/produk/${initial.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                Lihat ID <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={`/en/products/${initial.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline"
              >
                Lihat EN <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      )}
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5">
          <div>
            <label className="block text-xs font-semibold mb-1">Status</label>
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "draft" | "published" | "archived")
              }
              className="px-3 py-2 rounded-md border border-[#CBD5E1] text-sm bg-white"
            >
              <option value="draft">Draft (Disembunyikan)</option>
              <option value="published">Published (Tampil di Publik)</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <label className="inline-flex items-center gap-2 text-sm pt-4 cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Tampilkan di Produk Unggulan Home
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Buat Produk"}
        </button>
      </div>
    </form>
  );
}
