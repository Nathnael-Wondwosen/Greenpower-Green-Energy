import React from "react";
import Image from "next/image";
import { Apple, Flower2, Sprout } from "lucide-react";
import type { Commodity } from "@/data/products";

interface CommodityImageProps {
  commodity: Commodity;
  sizes?: string;
  priority?: boolean;
  /** Adds the hover zoom used inside cards (parent needs the `group` class). */
  hoverZoom?: boolean;
}

/**
 * Renders a commodity's photo. Supports zooming into one part of a shared photo
 * (imageFocus), and falls back to a designed illustration when no photo exists.
 * Must be placed inside a positioned container with a fixed aspect ratio.
 */
export function CommodityImage({
  commodity,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  hoverZoom = false,
}: CommodityImageProps) {
  const zoom = hoverZoom
    ? "transition duration-700 ease-out group-hover:scale-110"
    : "";

  if (!commodity.image) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-forest-600 via-forest-800 to-forest-950">
        <div className="bg-grid-pattern absolute inset-0 opacity-60" />
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold-400/25 blur-3xl" />
        <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className={`absolute inset-0 flex items-center justify-center gap-5 ${zoom}`}>
          {[Apple, Flower2, Sprout].map((Icon, i) => (
            <div
              key={i}
              className={`flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-gold-200 backdrop-blur sm:h-20 sm:w-20 ${
                i === 1 ? "-translate-y-3 text-rose-200" : "translate-y-2"
              }`}
            >
              <Icon className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (commodity.imageFocus) {
    return (
      <div className={`absolute inset-0 ${zoom}`}>
        <div
          className="absolute inset-0 scale-[1.9]"
          style={{ transformOrigin: commodity.imageFocus }}
        >
          <Image
            src={commodity.image}
            alt={commodity.name}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
          />
        </div>
      </div>
    );
  }

  return (
    <Image
      src={commodity.image}
      alt={commodity.name}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${zoom}`}
    />
  );
}
