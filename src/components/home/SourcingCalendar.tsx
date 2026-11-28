import React from "react";
import Link from "next/link";
import { CalendarDays, Compass, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const REGIONS = [
  {
    region: "Humera",
    zone: "Northwest lowlands",
    crops: ["White Sesame", "Black Sesame"],
  },
  {
    region: "Wollega & Pawe",
    zone: "Western belt",
    crops: ["Soybeans", "White Sesame"],
  },
  {
    region: "Rift Valley & South",
    zone: "Central-south",
    crops: ["Red Kidney Beans"],
  },
  {
    region: "Arsi & Bale",
    zone: "Southeast highlands",
    crops: ["Flaxseed"],
  },
  {
    region: "Central & North Highlands",
    zone: "Highland plateau",
    crops: ["Niger Seed (Noug)"],
  },
  {
    region: "Hararghe & Gambella",
    zone: "East & far west",
    crops: ["Groundnuts"],
  },
];

// Crop-year view: September → August, so seasons that span New Year read as one bar.
const MONTHS = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

// Harvest months taken from the product catalogue (harvestSeason).
const CALENDAR = [
  { name: "Red Kidney Beans", slug: "red-kidney-beans", months: ["Oct", "Nov", "Dec", "Jan"] },
  { name: "Soybeans", slug: "soybeans", months: ["Nov", "Dec", "Jan", "Feb"] },
  { name: "White Sesame", slug: "white-sesame-seed", months: ["Oct", "Nov", "Dec", "Jan"] },
  { name: "Black Sesame", slug: "black-sesame-seed", months: ["Oct", "Nov", "Dec", "Jan"] },
  { name: "Niger Seed", slug: "niger-seed", months: ["Nov", "Dec", "Jan", "Feb"] },
  { name: "Flaxseed", slug: "flaxseed", months: ["Nov", "Dec", "Jan"] },
  { name: "Groundnuts", slug: "groundnuts", months: ["Oct", "Nov", "Dec", "Jan"] },
];

export function SourcingCalendar() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="Origin & Seasonality"
            title="Rooted in Ethiopia's prime growing belts"
            description="Each commodity comes from the region best suited to it, so you can plan contracts around the new-crop window."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Regions */}
          <div className="lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {REGIONS.map((r, i) => (
                <Reveal key={r.region} delay={(i % 2) * 90} className="h-full">
                  <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-cream-50/60 p-5">
                    <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gold-400/10 transition duration-500 group-hover:scale-150" />
                    <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-600">
                      <MapPin className="h-3.5 w-3.5" />
                      {r.zone}
                    </div>
                    <h3 className="relative mt-2 font-serif text-lg font-bold text-forest-950">
                      {r.region}
                    </h3>
                    <div className="relative mt-3 flex flex-wrap gap-1.5">
                      {r.crops.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-forest-900 px-2.5 py-1 text-[11px] font-semibold text-gold-200"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Harvest calendar */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-forest-950 p-6 text-white shadow-2xl shadow-forest-950/25 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400 ring-1 ring-gold-400/30">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold">Harvest Calendar</h3>
                    <p className="text-xs text-emerald-100/60">
                      Crop-year view · September to August
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-emerald-100/70">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-3 w-5 rounded-sm bg-gradient-to-r from-gold-500 to-gold-300" />
                    New-crop harvest
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Compass className="h-3.5 w-3.5 text-gold-400" />
                    Stock on request
                  </span>
                </div>
              </div>

              <div className="mt-8 overflow-x-auto">
                <table className="w-full min-w-[620px] border-separate border-spacing-y-2 text-sm">
                  <thead>
                    <tr>
                      <th className="w-36 pb-2 text-left text-[11px] font-bold uppercase tracking-wider text-gold-400/90">
                        Commodity
                      </th>
                      {MONTHS.map((m) => (
                        <th
                          key={m}
                          className="pb-2 text-center text-[11px] font-semibold uppercase tracking-wider text-emerald-100/50"
                        >
                          {m}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {CALENDAR.map((row) => (
                      <tr key={row.slug} className="group">
                        <td className="pr-3">
                          <Link
                            href={`/products/${row.slug}`}
                            className="font-semibold text-emerald-50 transition group-hover:text-gold-300"
                          >
                            {row.name}
                          </Link>
                        </td>
                        {MONTHS.map((m, idx) => {
                          const active = row.months.includes(m);
                          const prev = idx > 0 && row.months.includes(MONTHS[idx - 1]);
                          const next = idx < MONTHS.length - 1 && row.months.includes(MONTHS[idx + 1]);
                          return (
                            <td key={m} className="px-0 py-0">
                              <div
                                className={`h-7 transition duration-300 ${
                                  active
                                    ? `bg-gradient-to-r from-gold-500 to-gold-400 group-hover:from-gold-400 group-hover:to-gold-300 ${
                                        prev ? "" : "ml-1 rounded-l-full"
                                      } ${next ? "" : "mr-1 rounded-r-full"}`
                                    : "mx-1 rounded-full bg-white/[0.05]"
                                }`}
                                title={active ? `${row.name}: harvest in ${m}` : undefined}
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-emerald-100/60">
                Harvest windows are indicative. Ask our export desk about
                current-season stock and forward contracts for any month.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
