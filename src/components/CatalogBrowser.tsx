"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { COMMODITIES, type CommodityCategory } from "@/data/products";
import { ProductCard } from "./ProductCard";

type FilterValue = "all" | CommodityCategory;

const TABS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Commodities" },
  { value: "flagship", label: "Flagship: Kidney & Soya" },
  { value: "oilseed", label: "Oilseeds Portfolio" },
  { value: "specialty", label: "Coffee, Spices, Gums & More" },
];

export function CatalogBrowser() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMODITIES.filter((item) => {
      const matchesTab = filter === "all" || item.category === filter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.botanicalName.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="space-y-10">
      {/* Filter Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilter(tab.value)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-forest-900 text-white shadow-sm"
                    : "bg-cream-100 text-forest-900 hover:bg-cream-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search beans, sesame, coffee..."
            className="w-full rounded-xl border border-slate-200 bg-cream-50 py-2 pl-10 pr-4 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-forest-900">
            No matching commodities found.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search or contact us directly for custom Ethiopian
            sourcing.
          </p>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((commodity) => (
            <ProductCard
              key={commodity.slug}
              commodity={commodity}
              featured={commodity.category === "flagship"}
            />
          ))}
        </div>
      )}

      {/* Quick Buyer Comparison Matrix */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-forest-950 px-6 py-5 text-white">
          <h2 className="text-lg font-bold">
            Export Specification Quick Comparison
          </h2>
          <p className="mt-0.5 text-xs text-emerald-100/75">
            Flagship Kidney Beans &amp; Soybeans first, followed by Ethiopian
            Oilseeds. Specialty lines have their own spec sheets.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-cream-100 text-xs font-bold uppercase tracking-wider text-forest-900">
              <tr>
                <th className="px-6 py-3.5">Commodity</th>
                <th className="px-6 py-3.5">Purity</th>
                <th className="px-6 py-3.5">Moisture</th>
                <th className="px-6 py-3.5">Oil / Protein</th>
                <th className="px-6 py-3.5">20ft FCL Load</th>
                <th className="px-6 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMMODITIES.filter((c) => c.category !== "specialty").map((item) => (
                <tr key={item.slug} className="hover:bg-cream-50/70">
                  <td className="px-6 py-4">
                    <div className="font-bold text-forest-950">
                      {item.shortName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.priorityBadge}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">
                    {item.purity}
                  </td>
                  <td className="px-6 py-4 text-slate-700">{item.moisture}</td>
                  <td className="px-6 py-4 text-slate-700">
                    {item.oilOrProtein}
                  </td>
                  <td className="px-6 py-4 text-slate-700">
                    {item.containerLoad}
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-bold text-forest-800 hover:text-gold-600"
                    >
                      View Sheet →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
