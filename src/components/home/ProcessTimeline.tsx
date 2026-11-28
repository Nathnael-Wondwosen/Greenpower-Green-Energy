import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  FileCheck2,
  FlaskConical,
  Package,
  Ship,
  Sparkles,
  Tractor,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    icon: Tractor,
    title: "Farm Procurement",
    desc: "Direct sourcing from growers in Humera, Wollega, Arsi, Bale and the Rift Valley.",
  },
  {
    icon: Sparkles,
    title: "Cleaning & Sorting",
    desc: "Gravity separation, destoning and color sorting to 99.0%–99.5% purity.",
  },
  {
    icon: FlaskConical,
    title: "Lab Verification",
    desc: "Moisture, oil/protein and admixture checks. Aflatoxin testing on request.",
  },
  {
    icon: Package,
    title: "Export Packaging",
    desc: "New 25 kg / 50 kg PP bags, jute sacks, container liners or private label.",
  },
  {
    icon: FileCheck2,
    title: "Inspection & Docs",
    desc: "SGS / Intertek at loading, plus Phytosanitary, Certificate of Origin and B/L.",
  },
  {
    icon: Ship,
    title: "Djibouti Departure",
    desc: "Container stuffing and FOB Djibouti, or CFR / CIF to your destination port.",
  },
];

export function ProcessTimeline() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 py-20 text-white sm:py-28">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/export-logistics.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-950/85 to-forest-950" />
        <div className="bg-dot-pattern-light absolute inset-0 opacity-60" />
        <div className="absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-gold-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Export Execution & Compliance"
              title="From Ethiopian farms to your destination port"
              description="International buyers need predictability. We run every stage in-house, so each container matches the contract it was sold on."
            />
          </Reveal>
          <Reveal delay={150}>
            <Link
              href="/quality"
              className="group inline-flex items-center gap-2 rounded-xl border border-gold-400/40 bg-white/5 px-5 py-3 text-sm font-bold text-gold-300 backdrop-blur transition hover:bg-gold-500 hover:text-forest-950"
            >
              Full Quality &amp; Logistics Workflow
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent lg:block" />

          <div role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 110} className="h-full">
                <div role="listitem" className="group relative flex h-full flex-col">
                  <div className="relative z-10 mx-0 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-400/40 bg-forest-900 text-gold-400 shadow-[0_0_0_8px_rgba(7,30,22,1)] transition duration-500 group-hover:-translate-y-1 group-hover:bg-gold-500 group-hover:text-forest-950 lg:mx-auto">
                    <step.icon className="h-7 w-7" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 font-mono text-[11px] font-bold text-forest-950 ring-4 ring-forest-950">
                      {i + 1}
                    </span>
                  </div>
                  <div className="mt-6 flex-1 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition duration-300 group-hover:border-gold-400/40 group-hover:bg-white/[0.07] lg:text-center">
                    <h3 className="font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-100/70">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
