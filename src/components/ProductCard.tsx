import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, MapPin } from "lucide-react";
import type { Commodity } from "@/data/products";
import { CommodityImage } from "./CommodityImage";

interface ProductCardProps {
  commodity: Commodity;
  featured?: boolean;
}

export function ProductCard({ commodity, featured = false }: ProductCardProps) {
  const specs = commodity.keySpecs ?? [
    { label: "Purity", value: commodity.purity },
    { label: "Moisture", value: commodity.moisture },
    { label: "Oil / Protein", value: commodity.oilOrProtein },
    { label: "20ft FCL", value: commodity.containerLoad },
  ];

  return (
    <article
      className={`card-lift card-shine group flex h-full flex-col overflow-hidden rounded-3xl bg-white ${
        featured
          ? "gold-ring shadow-lg shadow-forest-950/10"
          : "border border-slate-200/80 shadow-sm"
      }`}
    >
      <Link
        href={`/products/${commodity.slug}`}
        className={`relative block overflow-hidden bg-forest-950 ${
          featured ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <CommodityImage
          commodity={commodity}
          hoverZoom
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-transparent" />

        <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm ${
              featured
                ? "bg-gradient-to-r from-gold-500 to-gold-400 text-forest-950"
                : "bg-forest-950/80 text-gold-300 ring-1 ring-gold-400/30 backdrop-blur-sm"
            }`}
          >
            {commodity.priorityBadge}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-md">
            <CalendarDays className="h-3 w-3 text-gold-300" />
            {commodity.harvestSeason}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-50/90">
            <MapPin className="h-3.5 w-3.5 text-gold-400" />
            {commodity.origin}
          </span>
          {featured && (
            <div className="mt-1 font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
              {commodity.shortName}
            </div>
          )}
        </div>
      </Link>

      <div className={`flex flex-1 flex-col ${featured ? "p-7 sm:p-8" : "p-6"}`}>
        <div className="mb-1 text-xs font-medium italic text-forest-600">
          {commodity.botanicalName}
        </div>
        <h3
          className={`font-bold text-forest-950 transition group-hover:text-forest-700 ${
            featured ? "text-2xl" : "text-xl"
          }`}
        >
          <Link href={`/products/${commodity.slug}`}>{commodity.name}</Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {commodity.tagline}
        </p>

        <dl
          className={`mt-5 grid gap-px overflow-hidden rounded-2xl bg-cream-200/70 text-xs ring-1 ring-cream-200 ${
            featured ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2"
          }`}
        >
          {specs.map((s) => (
            <div key={s.label} className="bg-cream-50 px-3.5 py-3 transition group-hover:bg-white">
              <dt className="font-medium text-slate-500">{s.label}</dt>
              <dd className="mt-0.5 font-bold text-forest-900">{s.value}</dd>
            </div>
          ))}
        </dl>

        {featured && (
          <ul className="mt-5 space-y-2">
            {commodity.applications.map((app) => (
              <li key={app} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                {app}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700">
            <CheckCircle2 className="h-3.5 w-3.5 text-gold-600" />
            {commodity.packaging}
          </span>
          <Link
            href={`/products/${commodity.slug}`}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full text-sm font-bold transition ${
              featured
                ? "bg-forest-900 px-4 py-2 text-white hover:bg-forest-800"
                : "text-forest-900 hover:text-gold-600"
            }`}
          >
            Specs &amp; Quote
            <ArrowRight
              className={`h-4 w-4 transition group-hover:translate-x-1 ${featured ? "text-gold-400" : ""}`}
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
