"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY } from "@/data/company";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/import-supply", label: "Import & Supply" },
  { href: "/quality", label: "Quality" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest-900/10 bg-white/95 backdrop-blur-md">
      {/* Top B2B Contact Strip */}
      <div className="bg-forest-950 text-xs text-emerald-100/90">
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              <span className="hidden sm:inline">{COMPANY.shortAddress}</span>
              <span className="sm:hidden">Kazanchis, Addis Ababa</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phones[0].raw}`}
              className="inline-flex items-center gap-1.5 transition hover:text-gold-400"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              {COMPANY.phones[0].display}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden items-center gap-1.5 transition hover:text-gold-400 md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10 xl:px-12">
        <Link href="/" className="focus:outline-none" onClick={() => setOpen(false)}>
          <BrandLogo variant="dark" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition xl:px-3.5 ${
                  active
                    ? "bg-forest-900/8 text-forest-900"
                    : "text-slate-600 hover:bg-cream-100 hover:text-forest-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact#rfq"
            className="inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800"
          >
            Request Export Quote
            <ArrowUpRight className="h-4 w-4 text-gold-400" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-forest-900 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-forest-900 text-white"
                      : "text-slate-700 hover:bg-cream-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact#rfq"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 px-4 py-3 text-sm font-bold text-forest-950"
            >
              Request Export Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
