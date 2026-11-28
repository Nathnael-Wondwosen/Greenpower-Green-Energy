import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FLAGSHIP_COMMODITIES, OILSEED_COMMODITIES } from "@/data/products";
import { COMPANY } from "@/data/company";
import { ProductCard } from "@/components/ProductCard";
import { RfqForm } from "@/components/RfqForm";
import { Hero } from "@/components/home/Hero";
import { CommodityMarquee } from "@/components/home/CommodityMarquee";
import { AboutStats } from "@/components/home/AboutStats";
import { IndustriesServed } from "@/components/home/IndustriesServed";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { SourcingCalendar } from "@/components/home/SourcingCalendar";
import { Divisions } from "@/components/home/Divisions";
import { TradeTermsFaq } from "@/components/home/TradeTermsFaq";
import { Reveal } from "@/components/home/Reveal";
import { SectionHeading } from "@/components/home/SectionHeading";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />
      <CommodityMarquee />

      {/* 2. About + key figures */}
      <AboutStats />

      {/* 3. Flagship commodities */}
      <section id="flagship" className="relative scroll-mt-28 overflow-hidden bg-cream-50 py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-gold-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Primary Export Priority"
                title="Lead commodities: kidney beans & soybeans"
                description="Our highest-volume export lines, prepared for international canneries, oil crushers, food manufacturers and wholesale commodity buyers."
              />
            </Reveal>
            <Reveal delay={120}>
              <Link
                href="/products"
                className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-forest-900/15 bg-white px-5 py-3 text-sm font-bold text-forest-900 shadow-sm transition hover:border-gold-500/50 hover:text-gold-600"
              >
                View Full Catalog
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {FLAGSHIP_COMMODITIES.map((item, i) => (
              <Reveal key={item.slug} delay={i * 140} className="h-full">
                <ProductCard commodity={item} featured />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Oilseeds portfolio */}
      <section className="relative border-y border-cream-200 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Ethiopian Oilseeds Portfolio"
              title="Premium oilseeds for global crushing & food supply"
              description="Sourced directly from Ethiopia's renowned growing belts (Humera, Wollega, Arsi and Bale) for high oil yield, clean sorting and consistent moisture."
            />
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {OILSEED_COMMODITIES.map((item, i) => (
              <Reveal key={item.slug} delay={(i % 3) * 110} className="h-full">
                <ProductCard commodity={item} />
              </Reveal>
            ))}

            {/* Custom sourcing card */}
            <Reveal delay={220} className="h-full">
              <div className="card-lift group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 p-8 text-white">
                <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-400/20 blur-3xl transition duration-700 group-hover:scale-125" />
                <div className="relative">
                  <span className="inline-block rounded-full bg-gold-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300 ring-1 ring-gold-400/30">
                    Custom Oilseed Sourcing
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-bold leading-snug text-white sm:text-3xl">
                    Sunflower, safflower &amp; contract lots
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-100/80">
                    Need a specific Ethiopian oilseed grade, Sortex 99.9% hulled
                    specification or a multi-container annual supply agreement?
                    Our sourcing team works to your spec.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-emerald-50/90">
                    {[
                      "Private-label 25 kg / 50 kg bag printing",
                      "Pre-shipment sample dispatch via DHL",
                      "Exporting worldwide · contract supply",
                    ].map((li) => (
                      <li key={li} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400" />
                        {li}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact#rfq"
                  className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-3.5 text-sm font-extrabold text-forest-950 shadow-lg shadow-gold-500/20 transition hover:-translate-y-0.5"
                >
                  Request Custom Specification
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Industries served */}
      <IndustriesServed />

      {/* 6. Farm → port process */}
      <ProcessTimeline />

      {/* 7. Origins & harvest calendar */}
      <SourcingCalendar />

      {/* 8. Business divisions */}
      <Divisions />

      {/* 9. Trade terms & FAQ */}
      <TradeTermsFaq />

      {/* 10. RFQ & contact */}
      <section
        id="rfq"
        className="relative isolate scroll-mt-28 overflow-hidden bg-forest-950 py-20 text-white sm:py-28"
      >
        <div className="bg-dot-pattern-light pointer-events-none absolute inset-0 -z-10 opacity-70" />
        <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-[460px] w-[460px] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[520px] w-[520px] rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="space-y-8 lg:col-span-5">
              <SectionHeading
                tone="dark"
                eyebrow="Start Trade Discussions"
                title="Connect with our Addis Ababa export desk"
                description="Share your target volume, commodity grade and destination port. We reply promptly with current harvest availability, CIF / FOB quotations and sample arrangements."
              />

              <div className="space-y-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-2 backdrop-blur">
                <div className="flex items-start gap-4 rounded-2xl p-4 transition hover:bg-white/[0.05]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      Head Office
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-50/90">
                      {COMPANY.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl p-4 transition hover:bg-white/[0.05]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      Telephone / WhatsApp
                    </div>
                    <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                      {COMPANY.phones.map((p) => (
                        <a
                          key={p.raw}
                          href={`tel:${p.raw}`}
                          className="rounded-xl border border-white/10 bg-forest-950/50 px-3 py-2 text-sm text-emerald-50/90 transition hover:border-gold-400/50 hover:text-gold-300"
                        >
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-400/80">
                            {p.primary ? "Primary" : "Alternative"}
                          </span>
                          <span className="font-semibold">{p.display}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl p-4 transition hover:bg-white/[0.05]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      Official Export Emails
                    </div>
                    <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                      {COMPANY.emails.map((e) => (
                        <a
                          key={e.display}
                          href={`mailto:${e.display}`}
                          className="rounded-xl border border-white/10 bg-forest-950/50 px-3 py-2 text-sm text-emerald-50/90 transition hover:border-gold-400/50 hover:text-gold-300"
                        >
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-400/80">
                            {e.primary ? "Primary" : "Alternative"}
                          </span>
                          <span className="block truncate font-semibold">
                            {e.display}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <span className="inline-flex items-center gap-2 text-sm text-emerald-100/70">
                  <Clock className="h-4 w-4 text-gold-400" />
                  Prompt replies from Addis Ababa (EAT, UTC+3)
                </span>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <RfqForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
