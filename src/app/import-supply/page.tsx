import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Cable,
  Cog,
  Droplets,
  Factory,
  HardHat,
  Mail,
  MessageCircle,
  Phone,
  Ship,
  Sun,
  Tractor,
  Warehouse,
  Wrench,
  Zap,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import {
  ENGINEERING_SERVICES,
  IMPORT_LINES,
  IMPORT_PROCESS,
  type ImportLineKey,
} from "@/data/imports";
import { Reveal } from "@/components/home/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";

export const metadata: Metadata = {
  title: "Import & Industrial Supply: Machinery, Electrical & Construction Materials",
  description:
    "Green Power imports industrial, agricultural and construction machinery, electrical equipment and appliances (solar, pumps, power distribution), and metal & non-metal construction materials and scrap for Ethiopian projects.",
};

const LINE_VISUALS: Record<
  ImportLineKey,
  { icon: typeof Cog; accents: (typeof Cog)[]; gradient: string }
> = {
  machinery: {
    icon: Tractor,
    accents: [Cog, Factory, Wrench],
    gradient: "from-forest-600 via-forest-800 to-forest-950",
  },
  electrical: {
    icon: Zap,
    accents: [Sun, Cable, Droplets],
    gradient: "from-[#1d5b4a] via-forest-900 to-[#06150f]",
  },
  construction: {
    icon: HardHat,
    accents: [Building2, Warehouse, Cog],
    gradient: "from-[#4b3a17] via-forest-900 to-forest-950",
  },
};

const SERVICE_ICONS = [Sun, Droplets, Wrench];

const SECTORS = [
  { icon: Tractor, label: "Commercial farms & irrigation schemes" },
  { icon: Factory, label: "Agro-processing & manufacturing plants" },
  { icon: HardHat, label: "Construction contractors" },
  { icon: Building2, label: "Real-estate & infrastructure developers" },
  { icon: Sun, label: "Solar & water project developers" },
  { icon: Warehouse, label: "Distributors & wholesalers" },
];

function inquiryLinks(topic: string) {
  const text = `Hello Green Power, I would like a quotation for: ${topic}.`;
  return {
    mail: `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Import inquiry: ${topic}`)}&body=${encodeURIComponent(text)}`,
    whatsapp: `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`,
  };
}

export default function ImportSupplyPage() {
  return (
    <div className="bg-cream-50">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-forest-950 text-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-forest-800 via-forest-950 to-[#04120c]" />
          <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
          <div className="absolute -right-32 -top-20 h-[520px] w-[520px] rounded-full bg-gold-500/15 blur-3xl" />
          <div className="absolute -bottom-40 left-10 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-[1480px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 xl:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span
                className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-300"
                style={{ animationDelay: "60ms" }}
              >
                <Ship className="h-3.5 w-3.5 text-gold-400" />
                Import &amp; Industrial Supply Division
              </span>
              <h1
                className="animate-fade-up mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "160ms" }}
              >
                Machinery, electrical equipment &amp;{" "}
                <span className="text-gold-gradient">construction materials</span>{" "}
                for Ethiopia
              </h1>
              <p
                className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-emerald-50/85 sm:text-lg"
                style={{ animationDelay: "280ms" }}
              >
                Alongside our agro-export desk, Green Power is licensed to import
                industrial, agricultural and construction machinery, electrical
                equipment and appliances, and metal and non-metal construction
                materials. We handle sourcing, shipping via Djibouti and customs
                clearance through to delivery on site.
              </p>
              <div
                className="animate-fade-up mt-9 flex flex-wrap gap-4"
                style={{ animationDelay: "400ms" }}
              >
                <a
                  href="#inquiry"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-7 py-4 text-sm font-extrabold text-forest-950 shadow-[0_12px_32px_-10px_rgba(221,183,94,0.7)] transition hover:-translate-y-0.5"
                >
                  Request a Supply Quotation
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a
                  href="#lines"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:border-gold-400/60 hover:bg-white/10"
                >
                  View Import Lines
                </a>
              </div>
            </div>

            {/* Quick index */}
            <div
              className="animate-fade-up lg:col-span-5"
              style={{ animationDelay: "320ms" }}
            >
              <div className="rounded-[28px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
                  What we import
                </div>
                <div className="mt-4 space-y-3">
                  {IMPORT_LINES.map((line, i) => {
                    const V = LINE_VISUALS[line.key];
                    return (
                      <a
                        key={line.key}
                        href={`#${line.anchor}`}
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-forest-950/40 p-4 transition hover:border-gold-400/50 hover:bg-forest-950/70"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400 ring-1 ring-gold-400/30 transition group-hover:bg-gold-500 group-hover:text-forest-950">
                          <V.icon className="h-6 w-6" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-mono text-[11px] font-bold text-gold-400">
                            0{i + 1}
                          </div>
                          <div className="text-sm font-bold text-white group-hover:text-gold-200">
                            {line.title}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-gold-400 transition group-hover:translate-x-1" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPORT LINES */}
      <div id="lines" className="scroll-mt-28">
        {IMPORT_LINES.map((line, idx) => {
          const V = LINE_VISUALS[line.key];
          const reverse = idx % 2 === 1;
          const links = inquiryLinks(line.title);
          return (
            <section
              key={line.key}
              id={line.anchor}
              className={`scroll-mt-28 py-20 sm:py-24 ${idx % 2 === 0 ? "bg-white" : "bg-cream-50"}`}
            >
              <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
                <div className="grid items-center gap-12 lg:grid-cols-12">
                  {/* Visual */}
                  <Reveal className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
                    <div
                      className={`card-shine group relative aspect-[4/3.4] overflow-hidden rounded-[28px] bg-gradient-to-br ${V.gradient} shadow-2xl shadow-forest-950/25`}
                    >
                      <div className="bg-grid-pattern absolute inset-0 opacity-70" />
                      <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-gold-400/25 blur-3xl transition duration-700 group-hover:scale-125" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          <div className="flex h-32 w-32 items-center justify-center rounded-[32px] border border-gold-400/40 bg-white/10 text-gold-300 shadow-2xl backdrop-blur transition duration-700 group-hover:rotate-3 group-hover:scale-105">
                            <V.icon className="h-16 w-16" />
                          </div>
                          {V.accents.map((A, i) => (
                            <div
                              key={i}
                              className={`animate-float-slow absolute flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-emerald-100 backdrop-blur ${
                                ["-left-24 -top-8", "-right-24 top-4", "-bottom-16 left-6"][i]
                              }`}
                              style={{ animationDelay: `${i * 0.9}s` }}
                            >
                              <A className="h-7 w-7" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/90 to-transparent p-6">
                        <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
                          {line.kicker}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {line.servedSectors.map((s) => (
                            <span
                              key={s}
                              className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  {/* Content */}
                  <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
                    <Reveal>
                      <SectionHeading
                        eyebrow={`0${idx + 1} · ${line.kicker}`}
                        title={line.title}
                        description={line.summary}
                      />
                    </Reveal>

                    <div className={`mt-8 grid gap-4 ${line.categories.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                      {line.categories.map((cat, i) => (
                        <Reveal key={cat.name} delay={i * 80} className="h-full">
                          <div className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-5">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-800">
                              {cat.name}
                            </h3>
                            <ul className="mt-3 space-y-2">
                              {cat.items.map((item) => (
                                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </Reveal>
                      ))}
                    </div>

                    <Reveal delay={200}>
                      <div className="mt-8 flex flex-wrap gap-3">
                        <a
                          href={links.mail}
                          className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-forest-800"
                        >
                          <Mail className="h-4 w-4 text-gold-400" />
                          Email an inquiry
                        </a>
                        <a
                          href={links.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-forest-900/15 bg-white px-5 py-3 text-sm font-bold text-forest-900 transition hover:border-emerald-500/50 hover:text-emerald-700"
                        >
                          <MessageCircle className="h-4 w-4 text-emerald-600" />
                          WhatsApp
                        </a>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ENGINEERING SERVICES */}
      <section className="relative overflow-hidden bg-forest-950 py-20 text-white sm:py-28">
        <div className="bg-dot-pattern-light pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              tone="dark"
              align="center"
              eyebrow="Energy & Water Services"
              title="From supply to working systems"
              description="Our engineering team supplies and installs the solar and water equipment we import, so you deal with one partner from purchase order to commissioning."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ENGINEERING_SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[i];
              return (
                <Reveal key={s.title} delay={i * 110} className="h-full">
                  <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.05] p-8 transition duration-500 hover:-translate-y-1.5 hover:border-gold-400/40 hover:bg-white/[0.08]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-400 ring-1 ring-gold-400/30 transition group-hover:bg-gold-500 group-hover:text-forest-950">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-serif text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-100/70">{s.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="How Import Supply Works"
              title="A clear five-step sourcing process"
            />
          </Reveal>
          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent lg:block" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {IMPORT_PROCESS.map((step, i) => (
                <Reveal key={step.title} delay={i * 100} className="h-full">
                  <div className="group relative flex h-full flex-col">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-900 font-serif text-xl font-bold text-gold-400 shadow-[0_0_0_8px_white] transition group-hover:-translate-y-1 group-hover:bg-gold-500 group-hover:text-forest-950">
                      {i + 1}
                    </div>
                    <div className="mt-5 flex-1 rounded-2xl border border-slate-200 bg-cream-50/60 p-5 transition group-hover:border-gold-500/40 group-hover:bg-white group-hover:shadow-lg">
                      <h3 className="font-bold text-forest-950">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="bg-cream-100/70 py-20 sm:py-24">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Who We Supply"
              title="Partners across Ethiopian industry"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s, i) => (
              <Reveal key={s.label} delay={(i % 3) * 90}>
                <div className="card-lift gold-ring flex items-center gap-4 rounded-2xl p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-forest-800 to-forest-950 text-gold-400">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-forest-950">{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INQUIRY CTA */}
      <section id="inquiry" className="scroll-mt-28 bg-cream-50 py-20 sm:py-24">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 p-8 text-white shadow-2xl sm:p-12 lg:p-16">
              <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
              <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
                    Supply Inquiry
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                    Tell us what your project needs
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-100/80">
                    Send the equipment list or specification, quantities and
                    delivery location. Our team will come back with sourcing
                    options and a quotation.
                  </p>
                </div>
                <div className="space-y-3 lg:col-span-5">
                  <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                      <Mail className="h-4 w-4" />
                      Direct Emails
                    </div>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {COMPANY.emails.map((e) => (
                        <a
                          key={e.display}
                          href={`mailto:${e.display}?subject=${encodeURIComponent(
                            "Import inquiry: machinery / electrical / construction materials"
                          )}`}
                          className="rounded-xl bg-forest-950/50 px-3 py-2 text-xs ring-1 ring-white/10 transition hover:ring-gold-400/50"
                        >
                          <span className="block text-[10px] font-bold uppercase text-gold-300/80">
                            {e.primary ? "Primary" : "Alternative"}
                          </span>
                          <span className="mt-0.5 block truncate font-bold text-white">
                            {e.display}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                      <Phone className="h-4 w-4" />
                      Telephone Lines
                    </div>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {COMPANY.phones.map((p) => (
                        <a
                          key={p.raw}
                          href={`tel:${p.raw}`}
                          className="rounded-xl bg-forest-950/50 px-3 py-2 text-xs ring-1 ring-white/10 transition hover:ring-gold-400/50"
                        >
                          <span className="block text-[10px] font-bold uppercase text-gold-300/80">
                            {p.primary ? "Primary" : "Alternative"}
                          </span>
                          <span className="mt-0.5 block font-bold text-white">
                            {p.display}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                  <a
                    href={inquiryLinks("an import supply request").whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-4 font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-400"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    className="block pt-1 text-center text-sm font-semibold text-gold-300 hover:text-gold-200"
                  >
                    Or visit our contact page →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
