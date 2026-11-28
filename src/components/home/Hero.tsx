import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  FileCheck2,
  Globe2,
  ShieldCheck,
  Ship,
  Sparkles,
} from "lucide-react";
import { COMPANY } from "@/data/company";

const LINEUP = [
  {
    rank: "01",
    name: "Red Kidney Beans",
    meta: "99.0–99.5% purity · 22–24 MT / 20ft",
    href: "/products/red-kidney-beans",
    image: "/images/kidney-beans.jpg",
  },
  {
    rank: "02",
    name: "Non-GMO Soybeans",
    meta: "38–40% protein · 18–20% oil",
    href: "/products/soybeans",
    image: "/images/soybeans.jpg",
  },
  {
    rank: "03",
    name: "Sesame · Noug · Flax",
    meta: "Humera & Wollega · up to 52% oil",
    href: "/products/white-sesame-seed",
    image: "/images/sesame-white.jpg",
  },
];

const TRUST = [
  {
    icon: Sparkles,
    label: "Cleaning Standard",
    value: "99.0% – 99.5%",
    sub: "Machine cleaned & color sorted",
  },
  {
    icon: Ship,
    label: "Shipping Terms",
    value: "FOB Djibouti / CIF",
    sub: "20ft & 40ft container loads",
  },
  {
    icon: ShieldCheck,
    label: "Inspection",
    value: "SGS / Intertek Ready",
    sub: "Independent loading checks",
  },
  {
    icon: FileCheck2,
    label: "Documentation",
    value: "Full Export Docs",
    sub: "Phytosanitary & Certificate of Origin",
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 text-white">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-commodities.jpg"
          alt="Ethiopian Red Kidney Beans, Soybeans and White Sesame in jute sacks"
          fill
          priority
          className="hero-kenburns object-cover object-center opacity-95 brightness-105"
        />
        <div className="absolute inset-0 bg-forest-950/55 lg:bg-transparent lg:bg-gradient-to-r lg:from-forest-950/90 lg:via-forest-950/55 lg:to-forest-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent" />
        <div className="bg-grid-pattern absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_60%)]" />
      </div>

      <div className="mx-auto max-w-[1480px] px-4 pb-14 pt-16 sm:px-6 sm:pt-24 lg:px-10 lg:pb-16 lg:pt-28 xl:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-7">
            <div
              className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-gold-400/40 bg-forest-950/60 py-1.5 pl-2 pr-4 text-xs font-bold uppercase tracking-[0.18em] text-gold-300 backdrop-blur-md"
              style={{ animationDelay: "80ms" }}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-500/20">
                <Globe2 className="h-3.5 w-3.5 text-gold-400" />
              </span>
              Direct Ethiopian Commodity Exporter
            </div>

            <h1
              className="animate-fade-up mt-7 font-serif text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[4.1rem]"
              style={{ animationDelay: "180ms" }}
            >
              Export-Grade Ethiopian{" "}
              <span className="text-gold-gradient">
                Kidney Beans, Soybeans
              </span>{" "}
              &amp; Premium Oilseeds
            </h1>

            <p
              className="animate-fade-up mt-7 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg"
              style={{ animationDelay: "300ms" }}
            >
              <strong className="font-semibold text-white">
                {COMPANY.legalName}
              </strong>{" "}
              connects international importers, food processors and oilseed
              crushers directly with Ethiopia&apos;s finest harvests:
              machine-cleaned, third-party inspected and shipped worldwide via
              the Port of Djibouti.
            </p>

            <div
              className="animate-fade-up mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "420ms" }}
            >
              <Link
                href="#flagship"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-7 py-4 text-sm font-extrabold text-forest-950 shadow-[0_12px_32px_-10px_rgba(221,183,94,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(221,183,94,0.85)]"
              >
                Explore Our Commodities
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="#rfq"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:border-gold-400/60 hover:bg-white/10"
              >
                Request FOB / CIF Quote
              </Link>
            </div>

            <ul
              className="animate-fade-up mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-emerald-50/85"
              style={{ animationDelay: "540ms" }}
            >
              {[
                "Non-GMO certificate available",
                "Pre-shipment samples via DHL",
                "Exporting worldwide via Djibouti",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-gold-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Glass lineup card */}
          <div
            className="animate-fade-up relative hidden lg:col-span-5 lg:block"
            style={{ animationDelay: "380ms" }}
          >
            <div className="animate-float-slow absolute -top-6 right-8 z-10 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/90 px-4 py-2 text-xs font-bold text-gold-200 shadow-xl backdrop-blur-md">
              <CalendarDays className="h-3.5 w-3.5 text-gold-400" />
              New crop season · Oct – Feb
            </div>

            <div className="relative rounded-[28px] border border-white/15 bg-gradient-to-b from-white/[0.12] to-white/[0.04] p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl">
              <div className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-gold-400/80 to-transparent" />

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
                    Current Export Priority
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                    Flagship Harvest Lineup
                  </h2>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1.5 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-400/30">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
                  Ready to Ship
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {LINEUP.map((row) => (
                  <Link
                    key={row.rank}
                    href={row.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-forest-950/40 p-3 pr-4 transition duration-300 hover:border-gold-400/50 hover:bg-forest-950/70"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                      <Image
                        src={row.image}
                        alt={row.name}
                        fill
                        sizes="56px"
                        className="object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-gold-400">
                          {row.rank}
                        </span>
                        <span className="truncate text-sm font-bold text-white group-hover:text-gold-300">
                          {row.name}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-xs text-emerald-100/70">
                        {row.meta}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gold-400 transition group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-gold-500/10 px-4 py-3 text-xs ring-1 ring-gold-400/20">
                <span className="text-emerald-50/85">
                  FOB Djibouti · CFR / CIF Worldwide
                </span>
                <Link
                  href="/contact#rfq"
                  className="font-bold text-gold-300 hover:text-gold-200"
                >
                  Get today&apos;s price →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div
          className="animate-fade-up mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4"
          style={{ animationDelay: "650ms" }}
        >
          {TRUST.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 bg-forest-950/80 px-6 py-5 transition hover:bg-forest-900/90"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400 ring-1 ring-gold-400/25">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gold-400/90">
                  {item.label}
                </div>
                <div className="mt-0.5 text-base font-bold text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs text-emerald-100/65">
                  {item.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
