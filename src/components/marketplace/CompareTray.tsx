"use client";

import Link from "next/link";
import { GitCompareArrows, X } from "lucide-react";
import { useCompare } from "@/context/CompareContext";

export function CompareTray() {
  const { count, maxItems, clearCompare } = useCompare();

  if (count === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
      role="region"
      aria-label="Product comparison tray"
    >
      <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/95 p-2 pl-4 text-white shadow-2xl backdrop-blur-md">
        <span className="flex items-center gap-2 text-sm font-semibold" aria-live="polite">
          <GitCompareArrows className="h-4 w-4 text-indigo-300" />
          {count} of {maxItems} selected
        </span>
        <Link
          href="/compare"
          className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        >
          Compare Products
        </Link>
        <button
          type="button"
          onClick={clearCompare}
          aria-label="Clear comparison"
          title="Clear comparison"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
