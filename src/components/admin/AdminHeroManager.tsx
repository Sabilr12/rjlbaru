"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from "lucide-react";

export interface AdminHeroSlide {
  id: string;
  src: string;
  alt: string;
  sortOrder: number;
}

const DEFAULT_FALLBACK_SLIDES = [
  { imageUrl: "/hero/foto1.jpeg", alt: "RJL Group wearpack coverall FRC" },
  { imageUrl: "/hero/foto2.jpeg", alt: "RJL Group seragam kerja safety" },
  { imageUrl: "/hero/foto3.jpeg", alt: "RJL Group produksi konveksi" },
];

export default function AdminHeroManager({
  initialSlides,
}: {
  initialSlides: AdminHeroSlide[];
}) {
  const router = useRouter();
  const [slides, setSlides] = useState<AdminHeroSlide[]>(initialSlides);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const persistSlides = async (
    nextSlides: AdminHeroSlide[],
    successMsg = "Foto hero berhasil diperbarui dan langsung tampil di Beranda."
  ) => {
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slides: nextSlides.map((s) => ({
            imageUrl: s.src,
            alt: s.alt.trim(),
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan foto hero.");
      }
      setSlides(data.slides);
      setNotice(successMsg);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  const uploadHeroFile = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("kind", "hero");
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Upload foto gagal.");
    return data.url as string;
  };

  const handleReplaceSlide = async (idx: number, file: File | undefined) => {
    if (!file) return;
    setUploadingKey(`replace-${idx}`);
    setError(null);
    setNotice(null);
    try {
      const url = await uploadHeroFile(file);
      const next = slides.map((s, i) => (i === idx ? { ...s, src: url } : s));
      await persistSlides(next, `Foto Slide ${idx + 1} berhasil diganti.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload foto gagal.");
    } finally {
      setUploadingKey(null);
    }
  };

  const handleAddSlides = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (slides.length + files.length > 10) {
      setError("Maksimal 10 foto di hero section.");
      return;
    }
    setUploadingKey("add");
    setError(null);
    setNotice(null);
    try {
      const added: AdminHeroSlide[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadHeroFile(file);
        added.push({
          id: `temp-${Date.now()}-${added.length}`,
          src: url,
          alt: "RJL Group wearpack coverall FRC",
          sortOrder: slides.length + added.length,
        });
      }
      const next = [...slides, ...added];
      await persistSlides(next, "Foto hero baru berhasil ditambahkan.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload foto gagal.");
    } finally {
      setUploadingKey(null);
    }
  };

  const handleMove = async (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    await persistSlides(copy, "Urutan slide hero diperbarui.");
  };

  const handleDelete = async (idx: number) => {
    if (slides.length <= 1) {
      setError("Minimal harus tersisa 1 foto pada hero section.");
      return;
    }
    const copy = slides.filter((_, i) => i !== idx);
    await persistSlides(copy, "Foto slide hero dihapus.");
  };

  const handleResetDefaults = async () => {
    if (!confirm("Kembalikan 3 foto hero bawaan?")) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slides: DEFAULT_FALLBACK_SLIDES }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal reset foto hero.");
      setSlides(data.slides);
      setNotice("Foto hero dikembalikan ke 3 foto bawaan.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal reset.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="rounded-xl border border-[#CBD5E1] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-bold text-[#11161C]">
            <ImageIcon className="w-4 h-4 text-[#DC2626]" />
            <span>Foto Slider Beranda ({slides.length}/10)</span>
          </div>
          <p className="text-xs text-[#52606D]">
            Disarankan foto landscape lebar (misal rasio 21:9 atau 16:9, lebar
            1920px+, format JPG/PNG/WebP maks. 8 MB). Otomatis dikompres HD.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={saving || Boolean(uploadingKey)}
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#CBD5E1] hover:border-[#11161C] text-xs font-semibold text-[#334155] cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Foto Bawaan</span>
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-red-grad hover:opacity-95 text-white text-xs font-semibold cursor-pointer">
            <Plus className="w-4 h-4" />
            <span>
              {uploadingKey === "add" ? "Mengunggah..." : "Tambah Foto Hero"}
            </span>
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              disabled={Boolean(uploadingKey) || saving}
              onChange={(e) => {
                handleAddSlides(e.target.files);
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      )}

      {notice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 flex flex-wrap items-center justify-between gap-3">
          <span>{notice}</span>
          <a
            href="/id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold underline"
          >
            Lihat Beranda <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Slides List */}
      <div className="space-y-4">
        {slides.map((slide, idx) => (
          <div
            key={slide.id + idx}
            className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Preview */}
            <div className="lg:col-span-6 bg-slate-100 relative aspect-[21/9] lg:aspect-auto lg:min-h-[210px] border-b lg:border-b-0 lg:border-r border-[#E2E4E8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt || `Slide ${idx + 1}`}
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/70 text-white font-[family-name:var(--font-mono)] text-xs font-semibold">
                SLIDE {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Controls */}
            <div className="lg:col-span-6 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#11161C] mb-1">
                    Keterangan Foto (Alt Text SEO)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={slide.alt}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSlides((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, alt: val } : s))
                        );
                      }}
                      placeholder="RJL Group wearpack coverall FRC"
                      className="flex-1 px-3 py-2 rounded-md border border-[#CBD5E1] text-sm"
                    />
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        persistSlides(
                          slides,
                          `Keterangan Slide ${idx + 1} disimpan.`
                        )
                      }
                      title="Simpan keterangan"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#CBD5E1] hover:border-[#11161C] text-xs font-semibold text-[#11161C] cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Simpan</span>
                    </button>
                  </div>
                </div>

                <p className="text-[11px] font-[family-name:var(--font-mono)] text-[#52606D] truncate">
                  Sumber: {slide.src}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E4E8] flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-red-grad hover:opacity-95 text-white text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {uploadingKey === `replace-${idx}`
                      ? "Mengunggah..."
                      : "Ganti Foto"}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={Boolean(uploadingKey) || saving}
                    onChange={(e) => {
                      handleReplaceSlide(idx, e.target.files?.[0]);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </label>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0 || saving}
                    onClick={() => handleMove(idx, -1)}
                    title="Geser ke atas"
                    className="p-2 rounded border border-[#CBD5E1] hover:border-[#11161C] text-[#334155] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === slides.length - 1 || saving}
                    onClick={() => handleMove(idx, 1)}
                    title="Geser ke bawah"
                    className="p-2 rounded border border-[#CBD5E1] hover:border-[#11161C] text-[#334155] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={slides.length <= 1 || saving}
                    onClick={() => handleDelete(idx)}
                    title="Hapus slide"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-600 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
