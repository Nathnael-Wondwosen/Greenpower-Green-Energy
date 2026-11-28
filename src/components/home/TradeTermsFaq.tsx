import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChevronDown,
  FileCheck2,
  Globe2,
  Handshake,
  Package,
  Plane,
  Ship,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const TERMS = [
  {
    icon: Ship,
    title: "Incoterms",
    value: "FOB · CFR · CIF",
    desc: "FOB Port of Djibouti, or delivered CFR / CIF to your destination port.",
  },
  {
    icon: Globe2,
    title: "Global Reach",
    value: "Exporting Worldwide",
    desc: "Delivering full containers to Middle East, Asia, Europe, Africa and global ports.",
  },
  {
    icon: Plane,
    title: "Pre-Shipment Samples",
    value: "Dispatched via DHL",
    desc: "Approve the physical lot before the container is stuffed.",
  },
  {
    icon: Package,
    title: "Packaging",
    value: "25 / 50 kg · Private Label",
    desc: "New woven PP, jute, vacuum or bulk liners, printed with your brand.",
  },
  {
    icon: Award,
    title: "Independent Inspection",
    value: "SGS / Intertek",
    desc: "Weight, moisture and quality verified by a third party at loading.",
  },
  {
    icon: FileCheck2,
    title: "Export Documents",
    value: "Complete Set",
    desc: "Phytosanitary, Certificate of Origin, Packing List, Invoice & B/L.",
  },
];

const FAQS = [
  {
    q: "What is the typical order size?",
    a: "Most buyers order in full container loads. One 20ft FCL carries roughly 18–24 MT depending on the commodity, for example 22–24 MT of red kidney beans or 18–19 MT of sesame. Talk to us about trial or mixed-commodity containers.",
  },
  {
    q: "Can I receive samples before confirming an order?",
    a: "Yes. We dispatch pre-shipment samples via DHL so you can verify purity, color and calibration against your specification before contracting.",
  },
  {
    q: "Are your soybeans Non-GMO?",
    a: "Our Ethiopian soybeans are 100% Non-GMO, grown in the western agricultural belt (Wollega / Pawe). A Non-GMO certificate is available with shipment.",
  },
  {
    q: "Which countries and regions do you export to?",
    a: "We export worldwide across the Middle East, Asia, Europe, Africa and the Americas. Commercial and contract terms are arranged directly per shipment and buyer agreement.",
  },
  {
    q: "Can you meet custom specifications or private labelling?",
    a: "Yes. Our sourcing team fulfils tailored grades such as 99.9% Sortex hulled sesame, sterilized niger seed or specific calibration, and prints private-label 25 kg / 50 kg bags.",
  },
  {
    q: "Which port do you ship from?",
    a: "All export containers depart through the Port of Djibouti. We quote FOB Djibouti, or CFR / CIF to your nominated destination port.",
  },
];

export function TradeTermsFaq() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Trade terms */}
        <Reveal>
          <SectionHeading
            eyebrow="Buyer Assurance"
            title="Clear trade terms, from first sample to bill of lading"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TERMS.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 90} className="h-full">
              <div className="card-lift group relative flex h-full gap-5 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-cream-50 p-6">
                <div className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-gold-400 to-gold-600 transition duration-500 group-hover:scale-y-100" />
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-900/5 text-forest-800 ring-1 ring-forest-900/10 transition duration-300 group-hover:bg-forest-900 group-hover:text-gold-400">
                  <t.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-gold-600">
                    {t.title}
                  </div>
                  <div className="mt-1 text-lg font-bold text-forest-950">
                    {t.value}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {t.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-24 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Buyer FAQ"
                title="Questions importers ask us first"
                description="Can't find your answer? Our Addis Ababa export desk replies promptly."
              />
              <div className="mt-8 rounded-2xl bg-forest-950 p-6 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                    <Handshake className="h-5 w-5" />
                  </div>
                  <div className="font-bold">Talk to a trade specialist</div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100/70">
                  Share your commodity, volume and destination port for a tailored
                  FOB / CIF quotation.
                </p>
                <Link
                  href="#rfq"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-300 hover:text-gold-200"
                >
                  Send an inquiry
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 60}>
                <details
                  className="group rounded-2xl border border-slate-200 bg-cream-50/50 transition open:border-gold-500/40 open:bg-white open:shadow-lg open:shadow-forest-950/5"
                  open={i === 0}
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-bold text-forest-950 transition hover:text-forest-700">
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold text-gold-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {f.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-slate-200 transition group-open:rotate-180 group-open:bg-forest-900 group-open:text-gold-400 group-open:ring-forest-900">
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 pl-[3.75rem] text-sm leading-relaxed text-slate-600">
                    {f.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
