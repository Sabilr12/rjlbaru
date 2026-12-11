import React from "react";

/**
 * Instant Suspense fallback rendered while dynamic routes stream from the server.
 */
export default function LocaleLoading() {
  return (
    <div className="min-h-[65vh] bg-white/80">
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-gradient-to-r from-[#991B1B] via-[#EF4444] to-[#FCA5A5] animate-route-pending" />
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-8 animate-pulse">
        <div className="space-y-3 max-w-xl">
          <div className="h-3 w-36 rounded bg-red-100" />
          <div className="h-9 w-3/4 rounded-md bg-slate-200/80" />
          <div className="h-4 w-full rounded bg-slate-100" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-48 rounded-xl border border-slate-200/70 bg-slate-100/70" />
          <div className="h-48 rounded-xl border border-slate-200/70 bg-slate-100/70" />
          <div className="h-48 rounded-xl border border-slate-200/70 bg-slate-100/70" />
        </div>
      </div>
    </div>
  );
}
