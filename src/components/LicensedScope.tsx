import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Coffee,
  Cog,
  HardHat,
  Landmark,
  Sprout,
  Zap,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { Reveal } from "./home/Reveal";
import { SectionHeading } from "./home/SectionHeading";

const ICONS = [Sprout, Coffee, Cog, Zap, HardHat];

interface LicensedScopeProps {
  className?: string;
}

/**
 * Shows the fields of business covered by the company's trade licenses.
 * Deliberately shows activity categories only (no numbers, names or capital).
 */
export function LicensedScope({ className = "" }: LicensedScopeProps) {
  return (
    <section className={`relative overflow-hidden bg-forest-950 py-20 text-white sm:py-28 ${className}`}>
      <div className="bg-dot-pattern-light pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[460px] w-[460px] rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <SectionHeading
              tone="dark"
              eyebrow="Licensed Trade Scope"
              title="Federally licensed for export and import trade"
              description="Green Power holds federal trade licenses from Ethiopia's Ministry of Trade and Regional Integration. They cover every line of business below, so you can source agro-commodities and industrial supply through one compliant partner."
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:justify-self-end">
            <div className="flex items-start gap-3 rounded-2xl border border-gold-400/25 bg-white/[0.04] p-5 backdrop-blur">
              <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <p className="text-sm leading-relaxed text-emerald-100/75">
                License documentation is shared with verified buyers and
                partners on request during contract onboarding.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {COMPANY.licensedScope.map((scope, i) => {
            const Icon = ICONS[i % ICONS.length];
            const isExport = scope.kind === "export";
            const colSpan = isExport ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <Reveal key={scope.group} delay={i * 90} className={`h-full ${colSpan}`}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-7 transition duration-500 hover:-translate-y-1.5 hover:border-gold-400/40">
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-400 ring-1 ring-gold-400/30 transition group-hover:bg-gold-500 group-hover:text-forest-950">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        isExport
                          ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/30"
                          : "bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/30"
                      }`}
                    >
                      {isExport ? "Export" : "Import"}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-bold leading-snug text-white">
                    {scope.group}
                  </h3>
                  <ul className="mt-4 flex-1 space-y-2">
                    {scope.activities.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-sm text-emerald-50/80">
                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-6 py-3.5 text-sm font-extrabold text-forest-950 transition hover:-translate-y-0.5"
            >
              Export Catalog
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/import-supply"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-gold-400/60 hover:bg-white/10"
            >
              Import &amp; Industrial Supply
              <ArrowRight className="h-4 w-4 text-gold-400 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
