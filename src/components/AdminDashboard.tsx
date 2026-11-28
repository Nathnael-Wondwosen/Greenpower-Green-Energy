"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import type { RfqInquiryRow, RfqStatus } from "@/lib/db";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
}

const STATUS_META: Record<
  RfqStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: "New",
    badgeClass: "bg-amber-100 text-amber-800 ring-1 ring-amber-300",
  },
  quoted: {
    label: "Quoted",
    badgeClass: "bg-sky-100 text-sky-800 ring-1 ring-sky-300",
  },
  in_progress: {
    label: "In Progress",
    badgeClass: "bg-indigo-100 text-indigo-800 ring-1 ring-indigo-300",
  },
  closed: {
    label: "Closed",
    badgeClass: "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300",
  },
};

export function AdminDashboard({
  initialAuthenticated,
}: AdminDashboardProps) {
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [inquiries, setInquiries] = useState<RfqInquiryRow[]>([]);
  const [dbConfigured, setDbConfigured] = useState(true);
  const [smtpConfigured, setSmtpConfigured] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | RfqStatus>("all");

  const [showPwdPanel, setShowPwdPanel] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwdMessage, setPwdMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [savingPwd, setSavingPwd] = useState(false);

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/admin/rfqs", { cache: "no-store" });
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setLoadError(data.error || "Failed to load inquiries.");
      } else {
        setDbConfigured(Boolean(data.dbConfigured));
        setSmtpConfigured(Boolean(data.smtpConfigured));
        setInquiries(data.inquiries ?? []);
      }
    } catch {
      setLoadError("Network error loading dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authed) {
      fetchInquiries();
    }
  }, [authed, fetchInquiries]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Login failed.");
      } else {
        setPassword("");
        setAuthed(true);
      }
    } catch {
      setAuthError("Network error signing in.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setInquiries([]);
  }

  async function handleStatusChange(id: number, status: RfqStatus) {
    setInquiries((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row))
    );
    const res = await fetch("/api/admin/rfqs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!res.ok) {
      fetchInquiries();
    }
  }

  async function handlePasswordUpdate(e: React.FormEvent) {
    e.preventDefault();
    setSavingPwd(true);
    setPwdMessage(null);
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwdMessage({ type: "err", text: data.error || "Update failed." });
      } else {
        setCurrentPassword("");
        setNewPassword("");
        setPwdMessage({
          type: "ok",
          text: "Admin password updated and saved securely.",
        });
      }
    } catch {
      setPwdMessage({ type: "err", text: "Network error updating password." });
    } finally {
      setSavingPwd(false);
    }
  }

  async function handleDelete(id: number) {
    const res = await fetch(`/api/admin/rfqs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((row) => row.id !== id));
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((row) => {
      const matchesStatus =
        statusFilter === "all" || row.status === statusFilter;
      const matchesQuery =
        !q ||
        row.reference_id.toLowerCase().includes(q) ||
        row.contact_name.toLowerCase().includes(q) ||
        row.company_name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.commodity.toLowerCase().includes(q) ||
        row.destination_port.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [inquiries, search, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: inquiries.length,
      new: inquiries.filter((r) => r.status === "new").length,
      active: inquiries.filter(
        (r) => r.status === "quoted" || r.status === "in_progress"
      ).length,
      closed: inquiries.filter((r) => r.status === "closed").length,
    };
  }, [inquiries]);

  function exportCsv() {
    const headers = [
      "Reference",
      "Created At",
      "Status",
      "Name",
      "Company",
      "Email",
      "Phone",
      "Commodity",
      "Quantity",
      "Incoterm",
      "Packaging",
      "Destination Port",
      "Notes",
    ];
    const escapeCell = (v: string) => `"${(v ?? "").replace(/"/g, '""')}"`;
    const rows = filtered.map((r) =>
      [
        r.reference_id,
        r.created_at,
        r.status,
        r.contact_name,
        r.company_name,
        r.email,
        r.phone,
        r.commodity,
        r.quantity_mt,
        r.incoterm,
        r.packaging,
        r.destination_port,
        r.notes,
      ]
        .map(escapeCell)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `green-power-rfqs-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-gold-400">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-serif text-2xl font-bold text-forest-950">
          Trade Desk Sign In
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Enter your administrator password to view and manage incoming buyer
          quotation requests.
        </p>

        {authError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {authError}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Admin Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-xl border border-slate-200 bg-cream-50 px-4 py-3 text-sm text-forest-950 outline-none focus:border-forest-700 focus:bg-white"
            />
          </div>
          <button
            type="submit"
            disabled={loggingIn}
            className="w-full rounded-xl bg-forest-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-forest-800 disabled:opacity-60"
          >
            {loggingIn ? "Signing In..." : "Access RFQ Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Status Banner if DB or SMTP isn't wired yet */}
      {(!dbConfigured || !smtpConfigured) && (
        <div className="flex flex-wrap items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <div className="font-bold">Environment Setup Status</div>
            <div className="mt-1 flex flex-wrap gap-4 text-xs">
              <span>
                Neon Postgres (`DATABASE_URL`):{" "}
                <strong>{dbConfigured ? "Connected" : "Pending"}</strong>
              </span>
              <span>
                Email SMTP (`SMTP_PASS`):{" "}
                <strong>{smtpConfigured ? "Connected" : "Pending"}</strong>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Top Metrics & Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total RFQs", value: counts.total },
          { label: "New Inquiries", value: counts.new },
          { label: "Quoted / Active", value: counts.active },
          { label: "Closed", value: counts.closed },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {card.label}
            </div>
            <div className="mt-1 font-serif text-3xl font-bold text-forest-950">
              {card.value}
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "new", "quoted", "in_progress", "closed"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  statusFilter === st
                    ? "bg-forest-900 text-white"
                    : "bg-cream-100 text-forest-900 hover:bg-cream-200"
                }`}
              >
                {st === "all" ? "All" : STATUS_META[st].label}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search buyer, ref, commodity..."
              className="w-full rounded-xl border border-slate-200 bg-cream-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-forest-700 focus:bg-white"
            />
          </div>
          <button
            type="button"
            onClick={fetchInquiries}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-forest-900 hover:bg-cream-100"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-forest-900 hover:bg-cream-100 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => {
              setShowPwdPanel((prev) => !prev);
              setPwdMessage(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-forest-900 hover:bg-cream-100"
          >
            <KeyRound className="h-3.5 w-3.5 text-gold-600" />
            Change Password
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl bg-forest-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-forest-800"
          >
            <LogOut className="h-3.5 w-3.5 text-gold-400" />
            Sign Out
          </button>
        </div>
      </div>

      {showPwdPanel && (
        <form
          onSubmit={handlePasswordUpdate}
          className="rounded-2xl border border-gold-500/30 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-forest-950">
                Change Admin Password
              </h3>
              <p className="text-xs text-slate-500">
                Stored securely hashed in Neon Postgres.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPwdPanel(false)}
              className="text-xs font-semibold text-slate-500 hover:text-forest-900"
            >
              Close
            </button>
          </div>
          {pwdMessage && (
            <div
              className={`mt-3 rounded-xl px-4 py-2.5 text-xs font-semibold ${
                pwdMessage.type === "ok"
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {pwdMessage.text}
            </div>
          )}
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <input
              type="password"
              required
              placeholder="Current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="rounded-xl border border-slate-200 bg-cream-50 px-3.5 py-2.5 text-sm outline-none focus:border-forest-700 focus:bg-white"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="New password (min 6 chars)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="rounded-xl border border-slate-200 bg-cream-50 px-3.5 py-2.5 text-sm outline-none focus:border-forest-700 focus:bg-white"
            />
            <button
              type="submit"
              disabled={savingPwd}
              className="rounded-xl bg-forest-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-forest-800 disabled:opacity-60"
            >
              {savingPwd ? "Updating..." : "Save New Password"}
            </button>
          </div>
        </form>
      )}

      {loadError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {loadError}
        </div>
      )}

      {/* Inquiries List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-forest-700" />
          <p className="mt-3 text-base font-bold text-forest-950">
            {inquiries.length === 0
              ? "No buyer inquiries recorded yet"
              : "No inquiries match your current filter"}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            New submissions from the RFQ form will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((row) => {
            const cleanPhone = row.phone.replace(/[^0-9]/g, "");
            return (
              <div
                key={row.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-forest-900">
                        {row.reference_id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          STATUS_META[row.status]?.badgeClass ??
                          STATUS_META.new.badgeClass
                        }`}
                      >
                        {STATUS_META[row.status]?.label ?? row.status}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(row.created_at).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-forest-950">
                      {row.commodity}
                    </h3>
                    <p className="text-xs font-medium text-slate-600">
                      {row.quantity_mt} · {row.incoterm} · {row.packaging}
                      {row.destination_port
                        ? ` · Port: ${row.destination_port}`
                        : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={row.status}
                      onChange={(e) =>
                        handleStatusChange(row.id, e.target.value as RfqStatus)
                      }
                      aria-label="Update inquiry status"
                      className="rounded-xl border border-slate-200 bg-cream-50 px-3 py-1.5 text-xs font-bold text-forest-950 outline-none focus:border-forest-700"
                    >
                      <option value="new">New</option>
                      <option value="quoted">Quoted</option>
                      <option value="in_progress">In Progress</option>
                      <option value="closed">Closed</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => handleDelete(row.id)}
                      title="Delete inquiry"
                      className="rounded-xl border border-slate-200 p-2 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="text-xs">
                    <span className="block font-semibold text-slate-400">
                      Buyer Contact
                    </span>
                    <span className="font-bold text-forest-950">
                      {row.contact_name}
                    </span>
                    {row.company_name && (
                      <span className="block text-slate-600">
                        {row.company_name}
                      </span>
                    )}
                  </div>
                  <div className="text-xs">
                    <span className="block font-semibold text-slate-400">
                      Email
                    </span>
                    <a
                      href={`mailto:${row.email}?subject=${encodeURIComponent(
                        `Re: Green Power Quotation ${row.reference_id} (${row.commodity})`
                      )}`}
                      className="font-semibold text-forest-800 hover:text-gold-600"
                    >
                      {row.email}
                    </a>
                  </div>
                  <div className="text-xs">
                    <span className="block font-semibold text-slate-400">
                      Phone / WhatsApp
                    </span>
                    <span className="font-semibold text-slate-700">
                      {row.phone || "—"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <a
                      href={`mailto:${row.email}?subject=${encodeURIComponent(
                        `Re: Green Power Quotation ${row.reference_id} (${row.commodity})`
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-forest-800"
                    >
                      <Mail className="h-3.5 w-3.5 text-gold-400" />
                      Reply Email
                    </a>
                    {cleanPhone && (
                      <a
                        href={`https://wa.me/${cleanPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-forest-900/20 bg-cream-100 px-3.5 py-2 text-xs font-bold text-forest-900 hover:bg-cream-200"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-forest-700" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>

                {row.notes && (
                  <div className="mt-4 rounded-xl bg-cream-50 px-4 py-3 text-xs leading-relaxed text-slate-700">
                    <strong className="text-forest-950">Notes: </strong>
                    {row.notes}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
