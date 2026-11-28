import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Inquiry Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  return (
    <div className="min-h-[75vh] bg-cream-50 pb-20">
      <section className="bg-forest-950 py-12 text-white">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Internal Trade Desk
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
            Buyer Quotation Dashboard
          </h1>
          <p className="mt-2 text-sm text-emerald-100/80">
            Manage incoming export and supply RFQs stored in Neon Postgres.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-4 pt-10 sm:px-6 lg:px-10 xl:px-12">
        <AdminDashboard initialAuthenticated={authed} />
      </section>
    </div>
  );
}
