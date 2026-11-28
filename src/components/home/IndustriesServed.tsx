import React from "react";
import { Bird, Cookie, Droplets, Factory, Soup, Store } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const INDUSTRIES = [
  {
    icon: Soup,
    title: "Canneries & Ready Meals",
    desc: "Uniformly calibrated, glossy red kidney beans with consistent cooking texture.",
    tags: ["Kidney Beans", "Chickpeas"],
  },
  {
    icon: Droplets,
    title: "Oil Crushers & Refiners",
    desc: "High-yield lots for soybean, sesame, noug, flax and peanut oil extraction.",
    tags: ["Soybeans", "Sesame", "Noug"],
  },
  {
    icon: Cookie,
    title: "Tahini, Bakery & Confectionery",
    desc: "Pearly Humera sesame, black sesame and roasting-grade groundnuts.",
    tags: ["White Sesame", "Groundnuts"],
  },
  {
    icon: Bird,
    title: "Wild Bird Feed Distributors",
    desc: "Native Ethiopian Niger Seed, sterilized to buyer specification on request.",
    tags: ["Niger Seed"],
  },
  {
    icon: Factory,
    title: "Food & Plant-Protein Makers",
    desc: "Non-GMO high-protein soybeans and omega-3 flaxseed for food formulations.",
    tags: ["Soybeans", "Flaxseed"],
  },
  {
    icon: Store,
    title: "Wholesale & Retail Grocery",
    desc: "Private-label 25 kg / 50 kg packing and mixed-commodity container options.",
    tags: ["Pulses", "Spices", "Coffee"],
  },
];

export function IndustriesServed() {
  return (
    <section className="relative overflow-hidden bg-cream-100/70 py-20 sm:py-28">
      <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Industries We Supply"
            title="Built around the way our buyers actually use the crop"
            description="From cannery lines to crushing plants, each lot is graded to the end use, not only to a generic export standard."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100} className="h-full">
              <div className="card-lift card-shine gold-ring group flex h-full flex-col overflow-hidden rounded-3xl p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-800 to-forest-950 text-gold-400 shadow-lg shadow-forest-900/25 transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="font-serif text-5xl font-bold text-cream-200 transition group-hover:text-gold-200">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-forest-800 ring-1 ring-forest-900/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
