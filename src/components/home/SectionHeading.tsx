import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      <span
        className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] ${
          dark ? "text-gold-400" : "text-gold-600"
        }`}
      >
        <span
          className={`h-px w-8 ${dark ? "bg-gold-400/70" : "bg-gold-500/70"}`}
        />
        {eyebrow}
        {centered && (
          <span
            className={`h-px w-8 ${dark ? "bg-gold-400/70" : "bg-gold-500/70"}`}
          />
        )}
      </span>
      <h2
        className={`mt-4 font-serif text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-forest-950"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-emerald-100/75" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
