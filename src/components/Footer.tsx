import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Ship } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY } from "@/data/company";

export function Footer() {
  return (
    <footer className="border-t border-gold-500/20 bg-forest-950 text-emerald-100/85">
      <div className="mx-auto max-w-[1480px] px-4 py-14 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="light" showLegal />
            <p className="text-sm leading-relaxed text-emerald-100/70">
              Exporting Ethiopian Red Kidney Beans, Non-GMO Soybeans, Oilseeds
              and specialty agro-commodities, and importing machinery, electrical
              equipment and construction materials for Ethiopian industry.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-forest-900/80 px-3 py-1.5 text-xs font-medium text-gold-200">
              <Ship className="h-3.5 w-3.5 text-gold-400" />
              {COMPANY.exportPort}
            </div>
          </div>

          {/* Primary Commodities */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">
              Flagship &amp; Oilseeds
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/products/red-kidney-beans"
                  className="transition hover:text-white"
                >
                  Red Kidney Beans (Flagship)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/soybeans"
                  className="transition hover:text-white"
                >
                  Non-GMO Soybeans (Flagship)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/white-sesame-seed"
                  className="transition hover:text-white"
                >
                  White Sesame (Humera / Wollega)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/black-sesame-seed"
                  className="transition hover:text-white"
                >
                  Black Sesame Seed
                </Link>
              </li>
              <li>
                <Link
                  href="/products/niger-seed"
                  className="transition hover:text-white"
                >
                  Niger Seed (Noug)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/flaxseed"
                  className="transition hover:text-white"
                >
                  Flaxseed &amp; Groundnuts
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">
              Specialty &amp; Import
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products/green-coffee-tea" className="transition hover:text-white">
                  Coffee &amp; Tea
                </Link>
              </li>
              <li>
                <Link href="/products/pepper-spices" className="transition hover:text-white">
                  Pepper, Spices &amp; Pulses
                </Link>
              </li>
              <li>
                <Link href="/products/frankincense-natural-gums" className="transition hover:text-white">
                  Frankincense &amp; Natural Gums
                </Link>
              </li>
              <li>
                <Link href="/products/fruits-vegetables-flowers-seeds" className="transition hover:text-white">
                  Produce, Flowers &amp; Seeds
                </Link>
              </li>
              <li>
                <Link href="/import-supply#machinery" className="transition hover:text-white">
                  Machinery Import
                </Link>
              </li>
              <li>
                <Link href="/import-supply#electrical" className="transition hover:text-white">
                  Electrical Equipment &amp; Solar
                </Link>
              </li>
              <li>
                <Link href="/import-supply#construction-materials" className="transition hover:text-white">
                  Construction Materials &amp; Scrap
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">
              Head Office (Ethiopia)
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{COMPANY.address}</span>
              </li>
              {COMPANY.phones.map((phone) => (
                <li key={phone.raw} className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  <a
                    href={`tel:${phone.raw}`}
                    className="transition hover:text-white"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              {COMPANY.emails.map((e) => (
                <li key={e.display} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                  <a
                    href={`mailto:${e.display}`}
                    className="transition hover:text-white"
                  >
                    {e.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-emerald-100/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights
            reserved.
          </p>
          <p>Exporting Quality Ethiopian Agricultural Commodities Worldwide</p>
        </div>
      </div>
    </footer>
  );
}
