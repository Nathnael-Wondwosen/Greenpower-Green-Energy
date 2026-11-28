import React from "react";
import { Leaf } from "lucide-react";

const ITEMS = [
  "Red Kidney Beans",
  "Non-GMO Soybeans",
  "Humera White Sesame",
  "Black Sesame",
  "Niger Seed (Noug)",
  "Highland Flaxseed",
  "Shelled Groundnuts",
  "Chickpeas & Mung Beans",
  "Cereals",
  "Arabica Coffee & Tea",
  "Pepper & Spices",
  "Frankincense & Myrrh",
  "Fruits & Cut Flowers",
];

export function CommodityMarquee() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div
      className="marquee-pause relative overflow-hidden border-y border-gold-500/25 bg-forest-900 py-4"
      aria-label="Export commodities"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-forest-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-forest-900 to-transparent" />
      <div className="animate-marquee flex w-max items-center">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            aria-hidden={i >= ITEMS.length}
            className="flex items-center gap-6 px-6 font-serif text-lg font-semibold tracking-wide text-emerald-50/90 whitespace-nowrap"
          >
            {item}
            <Leaf className="h-4 w-4 text-gold-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
