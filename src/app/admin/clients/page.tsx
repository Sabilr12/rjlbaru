import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminNav from "@/components/admin/AdminNav";
import AdminClientsManager from "@/components/admin/AdminClientsManager";

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const clients = await prisma.client.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div>
      <AdminNav userEmail={session.email} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#11161C]">
            Data Client
          </h1>
          <p className="text-sm text-[#52606D] mt-0.5">
            Catat client Anda. Centang &quot;Tampilkan di website&quot; agar
            nama &amp; logo muncul di halaman Klien (setelah ada persetujuan
            dari client).
          </p>
        </div>
        <AdminClientsManager
          clients={clients.map((c) => ({
            id: c.id,
            name: c.name,
            sector: c.sector,
            city: c.city,
            contactName: c.contactName,
            phone: c.phone,
            email: c.email,
            notes: c.notes,
            logoUrl: c.logoUrl,
            showPublic: c.showPublic,
            sortOrder: c.sortOrder,
          }))}
        />
      </main>
    </div>
  );
}
