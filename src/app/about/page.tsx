import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Droplets,
  Globe2,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Ship,
  Target,
  Wrench,
  Zap,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { LicensedScope } from "@/components/LicensedScope";

export const metadata: Metadata = {
  title: "About Company — Vision, Mission & Corporate Profile",
  description:
    "Corporate profile of Green Power Global Energy and Construction PLC: vision, mission, core values, licensed export and import trade scope, and energy & water works services.",
};

const VALUE_ICONS = [
  ShieldCheck,
  Handshake,
  Award,
  Compass,
  Leaf,
  Wrench,
];

export default function AboutPage() {
  return (
    <div className="bg-cream-50 pb-20">
      {/* 1. EXECUTIVE CORPORATE HERO */}
      <section className="relative overflow-hidden bg-forest-950 py-16 text-white sm:py-20">
        <div className="bg-grid-pattern absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-300">
              <Globe2 className="h-3.5 w-3.5 text-gold-400" />
              Corporate Profile • Addis Ababa, Ethiopia
            </span>
            <h1 className="mt-5 font-serif text-3xl font-bold leading-tight sm:text-5xl">
              {COMPANY.legalName}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-emerald-100/85 sm:text-lg">
              A multi-sector Ethiopian trading and engineering enterprise,
              exporting{" "}
              <strong className="text-gold-300">
                Kidney Beans, Non-GMO Soybeans, Oilseeds
              </strong>{" "}
              and specialty agro-commodities worldwide, while importing
              machinery, electrical equipment and construction materials and
              delivering solar and water solutions in Ethiopia.
            </p>
          </div>

          {/* Executive Key Pillars Strip */}
          <div className="mt-10 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Flagship Export Desk",
                value: "Kidney Beans & Soybeans",
                sub: "Followed by full oilseed portfolio",
              },
              {
                label: "Specialty Exports",
                value: "Coffee, Spices, Gums & Produce",
                sub: "Cleaned, graded & export-packed",
              },
              {
                label: "Import & Supply",
                value: "Machinery, Electrical & Materials",
                sub: "Plus solar, pumps & water works",
              },
              {
                label: "Global Dispatch",
                value: "Port of Djibouti Gateway",
                sub: "FOB / CIF / CFR container trade",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-forest-900/60 px-5 py-4 backdrop-blur-sm"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                  {item.label}
                </div>
                <div className="mt-1 text-base font-bold text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs text-emerald-100/70">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. COMPANY OVERVIEW & OFFICIAL CORPORATE CARDS */}
      <section className="mx-auto max-w-[1480px] px-4 pb-20 pt-16 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Established &amp; Well-Organized Partner
            </span>
            <h2 className="font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              Built on Agricultural Depth, Technical Discipline &amp; Long-Term
              Global Trade
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-justify sm:text-base">
              Established over 2 years ago, Headquartered in Kazanchis, Addis Ababa. {" "}
              <strong>{COMPANY.legalName}</strong> brings years of dedicated trade experience, operates with an integrated
              structure designed for international buyers who demand reliability
              at scale. Our primary international export focus centers on{" "}
              <strong>
                Red Kidney Beans, Non-GMO Soybeans, and Ethiopia&apos;s finest
                Oilseeds
              </strong>{" "}
              (White and Black Sesame, Niger Seed/Noug, Flaxseed, and
              Groundnuts), complemented by pulses and cereals, coffee and tea,
              pepper and spices, frankincense and natural gums, and fresh
              produce, cut flowers and plant seeds.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-justify sm:text-base">
              Alongside our export operations, our import division sources
              industrial, agricultural and construction machinery, electrical
              equipment and appliances, and metal and non-metal construction
              materials, while our engineering team supplies and installs
              solar and water-pumping systems and delivers water works. This dual
              strength reflects an organization with deep operational roots,
              compliant logistics, and a commitment to long-term partnerships.
            </p>

            {/* Organized Service List */}
            <div className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-sm sm:p-6">
              <div className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Core Business Activities
              </div>
              <ul className="mt-3.5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {[
                  "International Import & Export Trade",
                  "Process & Export All Types of Oilseeds",
                  "Process & Export Pulses & Spices",
                  "Export Frankincense, Coffee & Natural Gums",
                  "Import Electro-Mechanical Equipment (Solars & Water Pumps)",
                  "Water Works, Pump Supply & Solarization Installation",
                ].map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2.5 text-sm font-medium leading-snug text-forest-950"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Office & Side-by-Side Contact Strip */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start gap-2.5 border-b border-slate-100 pb-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <div className="text-xs sm:text-sm">
                  <span className="font-bold text-forest-950">Head Office: </span>
                  <span className="text-slate-600">
                    Kazanchis, Zewditu Street, Galaxy Finishing Mall, Office No. 310
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-950">
                    <Phone className="h-3.5 w-3.5 text-gold-600" />
                    Direct Lines
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 xl:grid-cols-2">
                    {COMPANY.phones.map((p) => (
                      <a
                        key={p.raw}
                        href={`tel:${p.raw}`}
                        className="rounded-xl border border-slate-200/80 bg-cream-50/70 px-3 py-2 text-xs font-semibold text-forest-900 transition hover:border-gold-500/50 hover:bg-white"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-600">
                          {p.primary ? "Primary" : "Alternative"}
                        </span>
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-950">
                    <Mail className="h-3.5 w-3.5 text-gold-600" />
                    Trade Emails
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 xl:grid-cols-2">
                    {COMPANY.emails.map((e) => (
                      <a
                        key={e.display}
                        href={`mailto:${e.display}`}
                        className="rounded-xl border border-slate-200/80 bg-cream-50/70 px-3 py-2 text-xs font-semibold text-forest-900 transition hover:border-gold-500/50 hover:bg-white"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-600">
                          {e.primary ? "Primary" : "Alternative"}
                        </span>
                        <span className="block truncate">{e.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-forest-800"
              >
                Explore Commodity Catalog
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </Link>
              <Link
                href="/contact#rfq"
                className="inline-flex items-center gap-2 rounded-xl border border-forest-900/20 bg-white px-6 py-3 text-sm font-bold text-forest-900 transition hover:bg-cream-100"
              >
                Request Export Quote
              </Link>
            </div>
          </div>

          {/* Official Corporate & Services Cards Stacked Vertically */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-gold-500/35 bg-forest-950 p-4 shadow-xl">
              <div className="relative aspect-[1024/686] w-full overflow-hidden rounded-2xl bg-white ring-1 ring-gold-400/25">
                <Image
                  src="/images/company-card.webp"
                  alt="Green Power Global Energy and Construction PLC — Official Corporate Profile Card"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-2 pb-0.5 text-xs text-emerald-100/85">
                <span className="font-semibold text-gold-300">
                  {COMPANY.legalName}
                </span>
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gold-500/35 bg-forest-950 p-4 shadow-xl">
              <div className="relative aspect-[1024/686] w-full overflow-hidden rounded-2xl bg-forest-950 ring-1 ring-gold-400/25">
                <Image
                  src="/images/services-card.webp"
                  alt="Green Power Global Energy and Construction PLC — Official Services List"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-2 pb-0.5 text-xs text-emerald-100/85">
                <span className="font-semibold text-gold-300">
                  Official Service Mandate
                </span>
                <span>Import • Process • Export • Energy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISION, MISSION & CORE VALUES */}
      <section className="border-t border-cream-200 bg-white py-20">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Corporate Philosophy
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              Vision, Mission &amp; Core Values
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              The guiding standards that govern how we source, process, inspect,
              and deliver every international shipment and engineering project.
            </p>
          </div>

          {/* Vision & Mission Cards */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-forest-950 p-8 text-white shadow-md sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-400">
                <Compass className="h-6 w-6" />
              </div>
              <span className="mt-5 block text-xs font-bold uppercase tracking-widest text-gold-400">
                Where We Are Going
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
                Our Vision
              </h3>
              <p className="mt-4 text-base leading-relaxed text-emerald-100/90 sm:text-justify">
                {COMPANY.vision}
              </p>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-forest-900/15 bg-cream-100 p-8 shadow-sm sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-gold-400">
                <Target className="h-6 w-6" />
              </div>
              <span className="mt-5 block text-xs font-bold uppercase tracking-widest text-gold-600">
                How We Deliver Every Day
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-forest-950 sm:text-3xl">
                Our Mission
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-justify">
                {COMPANY.mission}
              </p>
            </div>
          </div>

          {/* Core Values Grid */}
          <div className="mt-12">
            <h3 className="text-sm font-bold uppercase tracking-widest text-forest-800">
              Our Six Core Values
            </h3>
            <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COMPANY.coreValues.map((value, idx) => {
                const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <div
                    key={value.title}
                    className="rounded-2xl border border-slate-200 bg-cream-50/70 p-6 transition hover:border-gold-500/50 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="text-base font-bold text-forest-950">
                        {value.title}
                      </h4>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-justify">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. LICENSED TRADE SCOPE */}
      <LicensedScope />

      {/* 5. ENGINEERING & TURNKEY EXECUTION */}
      <section className="mx-auto max-w-[1480px] px-4 pt-20 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Engineering &amp; Turnkey Delivery
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              Energy, Water Works &amp; Solarization Execution
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Alongside our federally licensed export and import trade lines above,
              our engineering team delivers end-to-end solar and water infrastructure
              across Ethiopia.
            </p>
          </div>
          <Link
            href="/import-supply"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-900 hover:text-gold-600"
          >
            Explore Import &amp; Engineering Supply
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Zap,
              title: "Solarization Systems",
              desc: "Import, supply and installation of solar PV arrays, inverters and battery storage for farms, facilities and off-grid sites.",
            },
            {
              icon: Droplets,
              title: "Water Works & Pumping",
              desc: "Water supply works for irrigation, commercial and community schemes—from borehole and surface pumps to distribution.",
            },
            {
              icon: Wrench,
              title: "Supply & Install Execution",
              desc: "Single-partner accountability from equipment specification and Djibouti customs clearance to commissioning on site.",
            },
          ].map((item, idx) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-forest-700/30 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-100 text-forest-900">
                    <item.icon className="h-5 w-5 text-gold-600" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-justify">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 5. PARTNER CTA BANNER */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-forest-950 p-8 text-white shadow-lg sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-400">
              <Ship className="h-4 w-4" />
              Ready for Global Trade &amp; Long-Term Supply
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
              Partner With Green Power for Your Next Ethiopian Commodity
              Shipment
            </h2>
            <p className="mt-2 text-sm text-emerald-100/80 sm:text-base">
              Request specifications, crop samples, or FOB Djibouti / CIF
              pricing for Kidney Beans, Soybeans, Sesame, Niger Seed, or
              specialty exports.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact#rfq"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-extrabold text-forest-950 transition hover:bg-gold-400"
            >
              Request Export Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              View All Commodities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
