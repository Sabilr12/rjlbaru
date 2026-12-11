"use client";

import React, { useMemo, useState } from "react";
import type { PublicClient } from "@/lib/catalog";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";

export interface ClientsDirectoryLabels {
  listTitle: string;
  listSubtitle: string;
  listEmpty: string;
  clientSearchPlaceholder: string;
  emptySearch: string;
  gridView: string;
  tableView: string;
  statCompanies: string;
  colNo: string;
  colCompany: string;
  showingText: string;
  ofText: string;
  clientsUnit: string;
  showAllBtn: string;
  paginateBtn: string;
}

export default function ClientsDirectory({
  clients,
  labels,
}: {
  clients: PublicClient[];
  labels: ClientsDirectoryLabels;
}) {
  const [clientQuery, setClientQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [page, setPage] = useState<number>(1);
  const [showAll, setShowAll] = useState<boolean>(false);

  const filteredClients = useMemo(() => {
    const q = clientQuery.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter((c) => c.name.toLowerCase().includes(q));
  }, [clients, clientQuery]);

  const pageSize = viewMode === "grid" ? 12 : 20;
  const totalPages = Math.max(1, Math.ceil(filteredClients.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const visibleClients = useMemo(() => {
    if (showAll) return filteredClients;
    const start = (safePage - 1) * pageSize;
    return filteredClients.slice(start, start + pageSize);
  }, [filteredClients, showAll, safePage, pageSize]);

  const startIndex = showAll ? 1 : (safePage - 1) * pageSize + 1;
  const endIndex = showAll
    ? filteredClients.length
    : Math.min(safePage * pageSize, filteredClients.length);

  const handleClientSearch = (val: string) => {
    setClientQuery(val);
    setPage(1);
  };

  if (clients.length === 0) {
    return (
      <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-10 text-center text-sm text-[#52606D]">
        {labels.listEmpty}
      </div>
    );
  }

  return (
    <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#11161C] tracking-tight">
                {labels.listTitle}
              </h2>
              <p className="text-sm text-[#52606D] mt-1">{labels.listSubtitle}</p>
            </div>

            {/* Compact summary count */}
            <div className="flex items-center font-[family-name:var(--font-mono)] text-xs shrink-0">
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#FECACA] text-[#11161C] shadow-2xs">
                <strong className="text-[#B91C1C]">{clients.length}</strong>{" "}
                {labels.statCompanies}
              </span>
            </div>
          </div>

          {/* Search company + view switcher */}
          <div className="border-t border-b border-[#FECACA]/70 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={clientQuery}
                onChange={(e) => handleClientSearch(e.target.value)}
                placeholder={labels.clientSearchPlaceholder}
                className="w-full pl-10 pr-8 py-2 rounded-full border border-[#FECACA] bg-white text-base sm:text-sm text-[#11161C] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#B91C1C]"
              />
              {clientQuery && (
                <button
                  type="button"
                  onClick={() => handleClientSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#11161C] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Grid / Table toggle */}
            <div className="inline-flex rounded-full border border-[#FECACA] bg-white p-0.5 shrink-0 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  setViewMode("grid");
                  setPage(1);
                }}
                title={labels.gridView}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-red-grad text-white shadow-xs"
                    : "text-[#52606D] hover:text-[#B91C1C]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{labels.gridView}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("table");
                  setPage(1);
                }}
                title={labels.tableView}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === "table"
                    ? "bg-red-grad text-white shadow-xs"
                    : "text-[#52606D] hover:text-[#B91C1C]"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{labels.tableView}</span>
              </button>
            </div>
          </div>

          {/* Client List Content */}
          {filteredClients.length === 0 ? (
            <div className="rounded-2xl border border-[#FECACA]/80 bg-white p-10 text-center space-y-3">
              <p className="text-sm text-[#52606D]">{labels.emptySearch}</p>
              <button
                type="button"
                onClick={() => {
                  setClientQuery("");
                  setPage(1);
                }}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-[#FECACA] hover:border-[#B91C1C] text-[#11161C] cursor-pointer"
              >
                {labels.showAllBtn}
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {visibleClients.map((c, idx) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-[#FECACA]/75 bg-white hover:border-[#B91C1C] hover:bg-[#FFF5F5]/60 transition-all p-5 flex items-center gap-3.5 shadow-2xs"
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#B91C1C] shrink-0 w-6">
                    {String(startIndex + idx).padStart(2, "0")}
                  </span>

                  {c.logoUrl && (
                    <div className="w-10 h-10 rounded-lg border border-[#FEE2E2] bg-white p-1 flex items-center justify-center shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.logoUrl}
                        alt={c.name}
                        loading="lazy"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}

                  <h3 className="font-[family-name:var(--font-display)] font-bold text-sm text-[#11161C] leading-snug line-clamp-2">
                    {c.name}
                  </h3>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#FECACA]/80 bg-white overflow-x-auto shadow-xs">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FFF5F5] border-b border-[#FECACA]/70 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#991B1B]">
                    <th className="px-4 py-3 w-16">{labels.colNo}</th>
                    <th className="px-4 py-3">{labels.colCompany}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FEE2E2]">
                  {visibleClients.map((c, idx) => (
                    <tr
                      key={c.id}
                      className="hover:bg-[#FFF5F5]/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#B91C1C]">
                        {String(startIndex + idx).padStart(2, "0")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {c.logoUrl && (
                            <div className="w-8 h-8 rounded-lg border border-[#FEE2E2] bg-white p-0.5 flex items-center justify-center shrink-0">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={c.logoUrl}
                                alt={c.name}
                                loading="lazy"
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                          )}
                          <span className="font-semibold text-[#11161C]">
                            {c.name}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination bar (handles 12 to hundreds of records cleanly) */}
          {filteredClients.length > pageSize && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-[#52606D]">
              <span className="font-[family-name:var(--font-mono)]">
                {labels.showingText} {startIndex}–{endIndex} {labels.ofText}{" "}
                {filteredClients.length} {labels.clientsUnit}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {!showAll && (
                  <>
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="p-2.5 rounded-full border border-[#FECACA] bg-white hover:border-[#B91C1C] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(
                        (p) =>
                          p === 1 ||
                          p === totalPages ||
                          Math.abs(p - safePage) <= 1
                      )
                      .map((p, idx, arr) => {
                        const prev = arr[idx - 1];
                        return (
                          <React.Fragment key={p}>
                            {prev && p - prev > 1 && (
                              <span className="px-1.5 text-[#94A3B8]">…</span>
                            )}
                            <button
                              type="button"
                              onClick={() => setPage(p)}
                              className={`min-w-[36px] h-9 px-2 rounded-full font-[family-name:var(--font-mono)] text-xs border transition-all cursor-pointer ${
                                p === safePage
                                  ? "bg-red-grad border-[#991B1B] text-white font-bold shadow-xs"
                                  : "bg-white border-[#FECACA] text-[#52606D] hover:border-[#B91C1C]"
                              }`}
                            >
                              {p}
                            </button>
                          </React.Fragment>
                        );
                      })}

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      className="p-2.5 rounded-full border border-[#FECACA] bg-white hover:border-[#B91C1C] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="ml-1 px-4 h-9 rounded-full border border-[#FECACA] bg-white hover:border-[#B91C1C] font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#B91C1C] font-semibold cursor-pointer"
                >
                  {showAll ? labels.paginateBtn : labels.showAllBtn}
                </button>
              </div>
            </div>
          )}
      </section>
  );
}
