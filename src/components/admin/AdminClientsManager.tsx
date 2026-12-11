"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Save, Trash2, Pencil, Upload, X, Eye, EyeOff } from "lucide-react";

export interface ClientRow {
  id: string;
  name: string;
  sector: string;
  city: string;
  contactName: string;
  phone: string;
  email: string;
  notes: string;
  logoUrl: string;
  showPublic: boolean;
  sortOrder: number;
}

type FormState = Omit<ClientRow, "id">;

const EMPTY: FormState = {
  name: "",
  sector: "",
  city: "",
  contactName: "",
  phone: "",
  email: "",
  notes: "",
  logoUrl: "",
  showPublic: false,
  sortOrder: 0,
};

const inputCls =
  "w-full px-3 py-2 rounded-md border border-[#CBD5E1] text-sm bg-white";

export default function AdminClientsManager({
  clients,
}: {
  clients: ClientRow[];
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    ...EMPTY,
    sortOrder: clients.length + 1,
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const reset = () => {
    setEditingId(null);
    setForm({ ...EMPTY, sortOrder: clients.length + 1 });
  };

  const startEdit = (c: ClientRow) => {
    const { id, ...rest } = c;
    setEditingId(id);
    setForm(rest);
    setError(null);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const uploadLogo = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload logo gagal.");
      set("logoUrl", data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload logo gagal.");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(
        editingId ? `/api/admin/clients/${editingId}` : "/api/admin/clients",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan client.");
      setNotice(editingId ? "Data client diperbarui." : "Client ditambahkan.");
      reset();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (c: ClientRow) => {
    if (!confirm(`Hapus client "${c.name}"?`)) return;
    setError(null);
    const res = await fetch(`/api/admin/clients/${c.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Gagal menghapus client.");
      return;
    }
    if (editingId === c.id) reset();
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </div>
      )}
      {notice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
          {notice}
        </div>
      )}

      <form
        onSubmit={submit}
        className="rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-[#E2E4E8] pb-3">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-base">
            {editingId ? "Edit Client" : "Tambah Client Baru"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#52606D] hover:text-[#11161C] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Batal edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Nama Perusahaan / Client *
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="PT Contoh Migas Sejahtera"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Sektor / Bidang Usaha
            </label>
            <input
              value={form.sector}
              onChange={(e) => set("sector", e.target.value)}
              placeholder="Migas, Konstruksi, Pertambangan..."
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Kota</label>
            <input
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
              placeholder="Duri, Riau"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Nama Kontak (PIC)
            </label>
            <input
              value={form.contactName}
              onChange={(e) => set("contactName", e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              No. WhatsApp / Telepon
            </label>
            <input
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="0812xxxxxxx"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5">
            Catatan Internal
          </label>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="Contoh: order coverall FRC 120 pcs, bordir logo, repeat order Maret."
            className={inputCls}
          />
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-3">
            {form.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={form.logoUrl}
                alt="Logo client"
                className="w-14 h-14 rounded border border-[#CBD5E1] object-contain bg-white"
              />
            ) : (
              <div className="w-14 h-14 rounded border border-dashed border-[#CBD5E1] flex items-center justify-center text-[10px] text-[#52606D]">
                Logo
              </div>
            )}
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-[#CBD5E1] hover:border-[#11161C] text-xs font-semibold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? "Mengunggah..." : "Unggah Logo"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => uploadLogo(e.target.files?.[0])}
              />
            </label>
            {form.logoUrl && (
              <button
                type="button"
                onClick={() => set("logoUrl", "")}
                className="text-xs text-red-600 hover:underline cursor-pointer"
              >
                Hapus logo
              </button>
            )}
          </div>

          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.showPublic}
              onChange={(e) => set("showPublic", e.target.checked)}
            />
            Tampilkan di website (halaman Klien)
          </label>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold">Urutan</span>
            <input
              type="number"
              min={0}
              value={form.sortOrder}
              onChange={(e) => set("sortOrder", Number(e.target.value))}
              className="w-20 px-2 py-1.5 rounded-md border border-[#CBD5E1] text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
          >
            {editingId ? (
              <Save className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Client"}
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E4E8] text-xs font-[family-name:var(--font-mono)] uppercase text-[#52606D]">
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Sektor / Kota</th>
                <th className="px-4 py-3">Kontak</th>
                <th className="px-4 py-3">Tampil</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E4E8]">
              {clients.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FAFC] align-top">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {c.logoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={c.logoUrl}
                          alt={c.name}
                          className="w-10 h-10 rounded border border-[#E2E4E8] object-contain bg-white shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded border border-[#E2E4E8] bg-[#F1F5F9] flex items-center justify-center text-xs font-bold text-[#52606D] shrink-0">
                          {c.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-[#11161C]">
                          {c.name}
                        </div>
                        {c.notes && (
                          <div className="text-xs text-[#52606D] line-clamp-1 max-w-xs">
                            {c.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#334155]">
                    {[c.sector, c.city].filter(Boolean).join(" · ") || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#334155]">
                    {c.contactName && <div>{c.contactName}</div>}
                    {c.phone && (
                      <div className="font-[family-name:var(--font-mono)]">
                        {c.phone}
                      </div>
                    )}
                    {c.email && <div>{c.email}</div>}
                    {!c.contactName && !c.phone && !c.email && "—"}
                  </td>
                  <td className="px-4 py-3">
                    {c.showPublic ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
                        <Eye className="w-3 h-3" /> Publik
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-semibold">
                        <EyeOff className="w-3 h-3" /> Internal
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEdit(c)}
                        title="Edit client"
                        className="p-1.5 rounded border border-transparent hover:border-[#CBD5E1] text-[#11161C] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(c)}
                        title="Hapus client"
                        className="p-1.5 rounded border border-transparent hover:border-red-200 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {clients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-[#52606D]"
                  >
                    Belum ada data client. Tambahkan lewat form di atas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
