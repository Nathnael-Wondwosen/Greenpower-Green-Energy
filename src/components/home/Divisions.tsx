import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Leaf, Sprout, Tractor, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const DIVISIONS = [
  {
    icon: Sprout,
    kicker: "Division 01",
    title: "Oilseeds & Flagship Agro Exports",
    image: "/images/hero-commodities.jpg",
    items: [
      "Red Kidney Beans & Non-GMO Soybeans",
      "White & Black Sesame (Humera / Wollega)",
      "Niger Seed, Flaxseed & Groundnuts",
      "Pulses & Cereals",
    ],
    href: "/products",
    cta: "Browse the catalog",
  },
  {
    icon: Leaf,
    kicker: "Division 02",
    title: "Specialty Ethiopian Agro & Botanicals",
    image: "/images/agro-spices-coffee.jpg",
    items: [
      "Green Arabica Coffee & Ethiopian Tea",
      "Red Pepper, Turmeric, Ginger & Spices",
      "Frankincense, Myrrh & Gum Arabic",
      "Fruits, Vegetables, Cut Flowers & Plant Seeds",
    ],
    href: "/products/green-coffee-tea",
    cta: "View specialty lines",
  },
  {
    icon: Tractor,
    kicker: "Division 03",
    title: "Import & Industrial Supply",
    image: "/images/import-industrial.jpg",
    items: [
      "Industrial, agricultural & construction machinery",
      "Electrical equipment & appliances",
      "Metal & non-metal construction materials",
      "Metal & non-metal scrap",
    ],
    href: "/import-supply",
    cta: "Explore import supply",
  },
  {
    icon: Wrench,
    kicker: "Division 04",
    title: "Energy, Water Works & Solarization",
    image: "/images/solar-water.jpg",
    items: [
      "High-efficiency solar power system imports",
      "Industrial & agricultural water pumps",
      "Water works project execution",
      "Turnkey pump & solarization installation",
    ],
    href: "/import-supply#inquiry",
    cta: "Discuss a solar or water project",
  },
];

export function Divisions() {
  return (
    <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Multi-Sector Capability"
            title="One trusted company, four business divisions"
            description="Kidney beans, soybeans and oilseeds anchor our export desk. Our wider trade licenses also cover specialty exports, industrial imports and energy and water solutions, all through a single counterpart."
          />
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {DIVISIONS.map((d, i) => (
            <Reveal key={d.title} delay={i * 120} className="h-full">
              <article className="card-lift card-shine group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200/80 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-950">
                  <Image
                    src={d.image}
                    alt={d.title}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-forest-950 shadow-lg">
                      <d.icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-200">
                      {d.kicker}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-serif text-xl font-bold leading-snug text-forest-950 xl:min-h-[3.5rem]">
                    {d.title}
                  </h3>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {d.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={d.href}
                    className="mt-6 inline-flex items-center justify-between rounded-xl bg-cream-100 px-4 py-3 text-sm font-bold text-forest-900 transition group-hover:bg-forest-900 group-hover:text-white"
                  >
                    {d.cta}
                    <ArrowUpRight className="h-4 w-4 text-gold-600 transition group-hover:rotate-45 group-hover:text-gold-400" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
