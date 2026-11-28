import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone, Ship } from "lucide-react";
import { COMPANY } from "@/data/company";
import { RfqForm } from "@/components/RfqForm";

export const metadata: Metadata = {
  title: "Contact & Export RFQ",
  description:
    "Contact Green Power Global Energy and Construction PLC in Addis Ababa for Kidney Beans, Soybeans, and Ethiopian Oilseeds quotations.",
};

export default function ContactPage() {
  return (
    <div className="bg-cream-50 pb-20">
      <section className="bg-forest-950 py-16 text-white">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            International Buyer Desk
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Request an Export Quotation
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-emerald-100/80 sm:text-base">
            Direct communication with our Addis Ababa office for FOB Djibouti or
            CIF pricing, crop samples, and multi-container supply agreements.
          </p>
        </div>
      </section>

      <section id="rfq" className="mx-auto max-w-[1480px] px-4 pt-12 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <MapPin className="h-5 w-5 text-gold-600" />
              <h2 className="mt-3 text-base font-bold text-forest-950">
                Addis Ababa Head Office
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {COMPANY.address}
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  "Galaxy Finishing Mall, Kazanchis, Zewditu Street, Addis Ababa, Ethiopia"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 hover:text-gold-600"
              >
                Open in Google Maps →
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Phone className="h-5 w-5 text-gold-600" />
              <h2 className="mt-3 text-base font-bold text-forest-950">
                Direct Telephone Lines
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {COMPANY.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`tel:${p.raw}`}
                    className="rounded-xl border border-slate-200/80 bg-cream-50/70 px-3.5 py-2.5 transition hover:border-gold-500/50 hover:bg-white"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-600">
                      {p.primary ? "Primary Line" : "Alternative Line"}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-forest-900">
                      {p.display}
                    </span>
                  </a>
                ))}
              </div>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-forest-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-forest-800"
              >
                <MessageSquare className="h-4 w-4 text-gold-400" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Mail className="h-5 w-5 text-gold-600" />
              <h2 className="mt-3 text-base font-bold text-forest-950">
                Email &amp; Port Dispatch
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {COMPANY.emails.map((e) => (
                  <a
                    key={e.display}
                    href={`mailto:${e.display}`}
                    className="rounded-xl border border-slate-200/80 bg-cream-50/70 px-3.5 py-2.5 transition hover:border-gold-500/50 hover:bg-white"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-gold-600">
                      {e.primary ? "Primary Email" : "Alternative Email"}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-forest-900">
                      {e.display}
                    </span>
                  </a>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
                <Ship className="h-4 w-4 text-forest-700" />
                {COMPANY.exportPort}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <RfqForm />
          </div>
        </div>
      </section>
    </div>
  );
}
