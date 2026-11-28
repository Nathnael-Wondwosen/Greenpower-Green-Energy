import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Globe2, MapPin, Sprout, Tractor, Wrench } from "lucide-react";
import { COMPANY } from "@/data/company";
import { COMMODITIES } from "@/data/products";
import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";

const PILLARS = [
  {
    icon: Sprout,
    title: "Oilseeds & Pulses",
    desc: "Red Kidney Beans, Soybeans, Sesame, Niger Seed, Flaxseed & Groundnuts.",
  },
  {
    icon: Globe2,
    title: "Coffee, Spices, Gums & Horticulture",
    desc: "Coffee & tea, pepper & spices, frankincense, fruits, vegetables & cut flowers.",
  },
  {
    icon: Tractor,
    title: "Machinery, Electrical & Construction Imports",
    desc: "Industrial, agricultural & construction machinery, electrical equipment and building materials.",
  },
  {
    icon: Wrench,
    title: "Solar, Pumps & Water Works",
    desc: "Supply and installation of solar and water-pumping systems.",
  },
];

const STATS = [
  { end: 99.5, decimals: 1, suffix: "%", label: "Max purity", sub: "Machine cleaned & sorted" },
  { end: COMMODITIES.length, decimals: 0, suffix: "", label: "Export lines", sub: "Flagship, oilseed & specialty" },
  { end: 24, decimals: 0, suffix: " MT", label: "Per 20ft FCL", sub: "Kidney bean container load" },
  { end: COMPANY.divisions.length, decimals: 0, suffix: "", label: "Business divisions", sub: "Export, import & energy" },
];

export function AboutStats() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="bg-dot-pattern pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]" />

      <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Image collage */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] shadow-2xl shadow-forest-950/20">
              <Image
                src="/images/export-logistics.jpg"
                alt="Green Power export warehouse and quality inspection"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-forest-950/40 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-10 -right-2 hidden w-[42%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl sm:block lg:-right-8">
              <div className="relative aspect-square">
                <Image
                  src="/images/soybeans.jpg"
                  alt="Non-GMO Ethiopian soybeans"
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="animate-float-slow absolute -left-3 top-8 flex items-center gap-3 rounded-2xl border border-gold-500/30 bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="font-serif text-xl font-bold leading-none text-forest-950">
                  99.5%
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Export purity
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-600">
                <span className="h-px w-8 bg-gold-500/70" />
                About Green Power
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-[1.15] tracking-tight text-forest-950 sm:text-4xl lg:text-[2.75rem]">
                A reliable Ethiopian partner built for global commodity trade
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                Headquartered in Kazanchis, Addis Ababa,{" "}
                <strong className="font-semibold text-forest-950">
                  {COMPANY.legalName}
                </strong>{" "}
                exports machine-cleaned Red Kidney Beans, Non-GMO Soybeans and
                Ethiopian oilseeds, alongside pulses, coffee, spices, frankincense
                and horticulture. Our import division supplies machinery,
                electrical equipment and construction materials, and our
                engineering team delivers solar and water solutions.
              </p>
            </Reveal>

            <div className="mt-8 space-y-3">
              {PILLARS.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 90}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-cream-50/70 p-4 transition duration-300 hover:border-gold-500/40 hover:bg-white hover:shadow-lg hover:shadow-forest-950/5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-400 transition duration-300 group-hover:scale-105 group-hover:bg-gold-500 group-hover:text-forest-950">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-forest-950">{pillar.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-xl bg-forest-900 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-forest-900/20 transition hover:-translate-y-0.5 hover:bg-forest-800"
                >
                  Read Our Full Profile &amp; Vision
                  <ArrowRight className="h-4 w-4 text-gold-400 transition group-hover:translate-x-1" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500">
                  <MapPin className="h-4 w-4 text-gold-600" />
                  Kazanchis, Zewditu Street, Addis Ababa
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats band */}
        <Reveal className="mt-24">
          <div className="grid gap-px overflow-hidden rounded-3xl border border-forest-900/10 bg-forest-900/10 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="group relative bg-gradient-to-b from-white to-cream-50 px-8 py-8 transition hover:from-cream-50 hover:to-cream-100"
              >
                <div className="absolute inset-x-8 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold-500 to-gold-300 transition duration-500 group-hover:scale-x-100" />
                <div className="font-serif text-4xl font-bold text-forest-900 sm:text-5xl">
                  <CountUp end={stat.end} decimals={stat.decimals} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-sm font-bold uppercase tracking-wider text-gold-600">
                  {stat.label}
                </div>
                <div className="mt-1 text-sm text-slate-500">{stat.sub}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
