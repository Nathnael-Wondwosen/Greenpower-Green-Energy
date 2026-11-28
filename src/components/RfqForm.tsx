"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { COMMODITIES } from "@/data/products";
import { COMPANY } from "@/data/company";

interface RfqFormProps {
  defaultCommodity?: string;
  compact?: boolean;
}

interface RfqSuccess {
  referenceId: string;
  savedToDb: boolean;
  emailSent: boolean;
  summary: {
    commodity: string;
    quantityMt: string;
    incoterm: string;
    email: string;
  };
}

const VOLUME_PRESETS = [
  "1 x 20ft FCL (~22 MT)",
  "2 x 20ft FCL (~45 MT)",
  "100+ MT Contract",
  "Sample / Trial",
];

export function RfqForm({
  defaultCommodity = "Ethiopian Red Kidney Beans",
  compact = false,
}: RfqFormProps) {
  const [form, setForm] = useState({
    contactName: "",
    companyName: "",
    email: "",
    phone: "",
    commodity: defaultCommodity,
    quantityMt: "1 x 20ft FCL (~22 MT)",
    incoterm: "FOB Djibouti",
    packaging: "50 kg PP Bags",
    destinationPort: "",
    notes: "",
  });

  const [showShipping, setShowShipping] = useState(!compact);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RfqSuccess | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit inquiry.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappText = encodeURIComponent(
    `Hello Green Power Team, I submitted RFQ ${result?.referenceId ?? ""} for ${form.commodity} (${form.quantityMt}, ${form.incoterm}). Destination: ${form.destinationPort || "TBD"}.`
  );
  const mailSubject = encodeURIComponent(
    `Trade Quotation Request: ${form.commodity} (${form.quantityMt})`
  );
  const mailBody = encodeURIComponent(
    `Name: ${form.contactName}\nCompany: ${form.companyName || "-"}\nEmail: ${form.email}\nPhone: ${form.phone || "-"}\nTarget Item: ${form.commodity}\nVolume / Spec: ${form.quantityMt}\nIncoterms: ${form.incoterm}\nPackaging: ${form.packaging}\nDestination: ${form.destinationPort || "-"}\nNotes: ${form.notes || "-"}`
  );

  if (result) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-forest-800">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-forest-950">
          Quotation Request Received
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Reference{" "}
          <span className="font-mono font-bold text-forest-900">
            {result.referenceId}
          </span>{" "}
          has been logged for{" "}
          <span className="font-semibold text-forest-900">
            {result.summary.commodity}
          </span>{" "}
          ({result.summary.quantityMt} — {result.summary.incoterm}).
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Our Addis Ababa trade desk will respond to{" "}
          <span className="font-semibold text-forest-950">
            {result.summary.email}
          </span>{" "}
          with pricing, specifications, and dispatch schedule.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-800"
          >
            <MessageSquare className="h-4 w-4 text-gold-400" />
            Fast-Track via WhatsApp
          </a>
          <a
            href={`mailto:${COMPANY.email}?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center gap-2 rounded-xl border border-forest-900/20 bg-cream-100 px-5 py-2.5 text-sm font-semibold text-forest-900 transition hover:bg-cream-200"
          >
            <Mail className="h-4 w-4 text-gold-600" />
            Open in Email App
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-cream-100"
          >
            New Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
            Quick Buyer Desk
          </span>
          <h3 className="mt-1 text-2xl font-bold text-forest-950">
            Request Quotation (RFQ)
          </h3>
        </div>
        <span className="rounded-full bg-cream-100 px-3 py-1 text-[11px] font-semibold text-forest-800">
          Direct to Addis Ababa Desk
        </span>
      </div>

      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Your Name *
          </label>
          <input
            type="text"
            required
            placeholder="Full name"
            value={form.contactName}
            onChange={(e) => setForm({ ...form, contactName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Business Email *
          </label>
          <input
            type="email"
            required
            placeholder="buyer@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Company Name
          </label>
          <input
            type="text"
            placeholder="Company / Importer Ltd."
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            placeholder="+1 / +971 / +49 ..."
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Target Commodity / Supply Line *
          </label>
          <select
            value={form.commodity}
            onChange={(e) => setForm({ ...form, commodity: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm font-medium text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
          >
            <optgroup label="Export Commodities (Flagship, Oilseeds & Specialty)">
              {COMMODITIES.map((item) => (
                <option key={item.slug} value={item.name}>
                  {item.priorityBadge} — {item.name}
                </option>
              ))}
              <option value="Sunflower & Safflower Seeds">
                Oilseed — Sunflower &amp; Safflower Seeds
              </option>
            </optgroup>
            <optgroup label="Import, Industrial & Engineering Supply">
              <option value="Industrial, Agricultural & Construction Machinery">
                Import — Industrial, Agricultural &amp; Construction Machinery
              </option>
              <option value="Electrical Equipment, Solar & Water Pumps">
                Import — Electrical Equipment, Solar Systems &amp; Water Pumps
              </option>
              <option value="Construction Materials & Scrap">
                Import — Metal &amp; Non-Metal Construction Materials
              </option>
              <option value="Solarization, Pump Installation & Water Works">
                Engineering — Solarization, Pump Supply &amp; Water Works
              </option>
            </optgroup>
          </select>
        </div>

        <div className="sm:col-span-2">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-700">
              Volume / Quantity
            </label>
            <div className="flex flex-wrap gap-1.5">
              {VOLUME_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setForm({ ...form, quantityMt: preset })}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                    form.quantityMt === preset
                      ? "bg-forest-900 text-gold-300"
                      : "bg-cream-100 text-forest-800 hover:bg-cream-200"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
          <input
            type="text"
            placeholder="e.g. 50 MT / 2 x 20ft FCL"
            value={form.quantityMt}
            onChange={(e) => setForm({ ...form, quantityMt: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
          />
        </div>

        {/* Shipping Toggle */}
        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={() => setShowShipping((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 hover:text-gold-600"
          >
            <ChevronDown
              className={`h-4 w-4 transition ${showShipping ? "rotate-180" : ""}`}
            />
            {showShipping ? "Hide" : "Add"} Shipping, Packaging &amp; Port
            Details (Optional)
          </button>
        </div>

        {showShipping && (
          <>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Incoterms
              </label>
              <select
                value={form.incoterm}
                onChange={(e) => setForm({ ...form, incoterm: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              >
                <option value="FOB Djibouti">FOB Djibouti</option>
                <option value="CIF Destination Port">
                  CIF Destination Port
                </option>
                <option value="CFR Destination Port">
                  CFR Destination Port
                </option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Packaging
              </label>
              <select
                value={form.packaging}
                onChange={(e) =>
                  setForm({ ...form, packaging: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              >
                <option value="50 kg PP Bags">50 kg New PP Woven Bags</option>
                <option value="25 kg PP Bags">25 kg New PP Woven Bags</option>
                <option value="Jute Bags">Export Jute Bags</option>
                <option value="Container Bulk Liner">
                  Container Bulk Liner
                </option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Destination Port &amp; Country
              </label>
              <input
                type="text"
                placeholder="e.g. Jebel Ali, UAE / Hamburg, Germany / Mombasa, Kenya"
                value={form.destinationPort}
                onChange={(e) =>
                  setForm({ ...form, destinationPort: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
              />
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
            Specifications / Notes
          </label>
          <textarea
            rows={compact ? 2 : 3}
            placeholder="Share target purity %, SGS/Intertek inspection needs, or custom packaging details..."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-cream-50/50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-700/15"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest-900 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-forest-800 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Inquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-gold-400" />
              Send Quotation Request
            </>
          )}
        </button>

        <a
          href={`https://wa.me/${COMPANY.whatsapp}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest-900/20 bg-cream-100 px-5 py-3.5 text-sm font-bold text-forest-900 transition hover:bg-cream-200"
        >
          <MessageSquare className="h-4 w-4 text-forest-700" />
          WhatsApp Desk
        </a>
      </div>
    </form>
  );
}
