"use client";

import BrandLogo from "@/components/BrandLogo";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login gagal.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-red-grad bg-dark-grid flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl border border-[#B91C1C] bg-[#7F1D1D] p-6 sm:p-8 text-white shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <BrandLogo className="w-12 h-12" />
          <div>
            <h1 className="font-[family-name:var(--font-display)] font-bold text-lg">
              Admin Katalog RJL
            </h1>
            <p className="text-xs font-[family-name:var(--font-mono)] text-red-200">
              RJL Konveksi · Protected Area
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-red-100 mb-1.5">
              Email Admin
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@rjlkonveksi.co.id"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#B91C1C] bg-red-grad text-white text-sm focus:outline-none focus:border-[#DC2626]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-red-100 mb-1.5">
              Kata Sandi
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#B91C1C] bg-red-grad text-white text-sm focus:outline-none focus:border-[#DC2626]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            {loading ? "Memverifikasi..." : "Masuk ke Admin"}
          </button>
        </form>
      </div>
    </div>
  );
}
