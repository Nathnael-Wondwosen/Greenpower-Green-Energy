import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  PackageCheck,
  Scale,
  Ship,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Quality Assurance & Export Logistics",
  description:
    "Machine cleaning, moisture control, SGS/Intertek inspection, 25kg/50kg PP packaging, and FOB Djibouti / CIF container shipping.",
};

const STEPS = [
  {
    step: "01",
    title: "Direct Highland Sourcing",
    desc: "Procurement from Ethiopia's prime agricultural belts—Rift Valley for Kidney Beans, Western Ethiopia for Non-GMO Soybeans, and Humera/Wollega/Arsi for Sesame, Niger Seed, and Flaxseed.",
  },
  {
    step: "02",
    title: "Cleaning, Destoning & Grading",
    desc: "Multi-stage air-screen cleaning, gravity separation, and optical sorting to reach 99.0%–99.5% export purity with minimal admixture.",
  },
  {
    step: "03",
    title: "Laboratory & Third-Party Inspection",
    desc: "Pre-shipment testing for moisture, oil/protein content, free fatty acids (FFA), and aflatoxin limits, with SGS or Intertek inspection on buyer request.",
  },
  {
    step: "04",
    title: "Container Stuffing & Djibouti Dispatch",
    desc: "Moisture-safe loading in 25 kg / 50 kg PP bags, jute sacks, or container bulk liners for smooth FOB Djibouti or CIF global ocean transit.",
  },
];

const DOCUMENTS = [
  "Commercial Invoice & Detailed Packing List",
  "Ethiopian Certificate of Origin",
  "Phytosanitary Certificate (Ministry of Agriculture)",
  "Fumigation Certificate",
  "Clean Bill of Lading (Ocean Freight)",
  "Non-GMO / Quality & Weight Certificate (SGS / Intertek)",
];

export default function QualityPage() {
  return (
    <div className="bg-cream-50 pb-20">
      <section className="bg-forest-950 py-16 text-white">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Export Standards
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Quality Assurance &amp; Global Logistics
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-emerald-100/80 sm:text-base">
            Every container of Kidney Beans, Soybeans, and Oilseeds is backed by
            strict cleaning tolerances, export-grade packaging, and compliant
            international trade documentation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-4 pt-14 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
            <Image
              src="/images/export-logistics.jpg"
              alt="Warehouse Quality Inspection and Export Sacks"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-5">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-900 font-mono text-sm font-bold text-gold-400">
                  {item.step}
                </div>
                <div>
                  <h2 className="text-base font-bold text-forest-950">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Packaging & Docs */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-100 text-forest-900">
                <PackageCheck className="h-6 w-6 text-gold-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-forest-950">
                  Packaging &amp; Container Loading
                </h2>
                <p className="text-xs text-slate-500">
                  Tailored to buyer warehouse and unloading workflows
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Scale,
                  title: "25 kg & 50 kg PP Bags",
                  text: "New heavy-duty UV-stabilized polypropylene bags with clear crop & lot markings.",
                },
                {
                  icon: Ship,
                  title: "20ft & 40ft FCL",
                  text: "18–24 MT per 20ft FCL depending on seed density, stuffed with desiccant protection.",
                },
                {
                  icon: Award,
                  title: "Jute & Bulk Liners",
                  text: "Available for specialty beans, coffee, and industrial crushing volumes.",
                },
                {
                  icon: CheckCircle2,
                  title: "Incoterms Supported",
                  text: "FOB Djibouti, CIF, and CFR to Middle East, Asia, Europe, and Africa.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-cream-50 p-4 text-sm"
                >
                  <card.icon className="h-4 w-4 text-forest-700" />
                  <h3 className="mt-2 font-bold text-forest-950">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-forest-900/15 bg-forest-950 p-8 text-white shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                <FileCheck2 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Standard Export Documentation
                </h2>
                <p className="text-xs text-emerald-100/70">
                  Issued per shipment for smooth destination customs clearance
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {DOCUMENTS.map((doc) => (
                <li
                  key={doc}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-forest-900/60 px-4 py-3 text-sm text-emerald-50"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400" />
                  {doc}
                </li>
              ))}
            </ul>

            <Link
              href="/contact#rfq"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-forest-950 transition hover:bg-gold-400"
            >
              Request Sample &amp; Spec Sheet
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
