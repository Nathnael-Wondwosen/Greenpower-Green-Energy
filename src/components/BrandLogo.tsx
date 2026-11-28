import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showLegal?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showLegal = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`relative shrink-0 ${
          isLight
            ? "h-12 w-12 rounded-xl bg-white/95 p-1.5 shadow-sm ring-1 ring-gold-400/35"
            : "mr-1 h-11 w-11"
        }`}
      >
        <Image
          src="/images/logo.webp"
          alt="Green Power Logo"
          width={160}
          height={160}
          priority
          className={`h-full w-full object-contain ${
            isLight ? "" : "scale-[1.22] sm:scale-[1.28]"
          }`}
        />
      </div>

      <div className="leading-tight">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`text-lg font-extrabold tracking-tight ${
              isLight ? "text-white" : "text-forest-900"
            }`}
          >
            GREEN
          </span>
          <span
            className={`text-lg font-extrabold tracking-tight ${
              isLight ? "text-gold-400" : "text-gold-600"
            }`}
          >
            POWER
          </span>
        </div>
        <div
          className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
            isLight ? "text-gold-200/80" : "text-forest-700"
          }`}
        >
          • Green Future •
        </div>
        {showLegal && (
          <div
            className={`mt-0.5 text-[10px] font-medium ${
              isLight ? "text-emerald-100/70" : "text-slate-500"
            }`}
          >
            Green Power Global Energy &amp; Construction PLC
          </div>
        )}
      </div>
    </div>
  );
}
