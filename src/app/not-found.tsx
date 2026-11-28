import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-cream-50 px-4 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
        404 — Page Not Found
      </span>
      <h1 className="mt-2 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
        Commodity or Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        The page you requested could not be found. Browse our Ethiopian Kidney
        Beans, Soybeans, and Oilseeds catalog instead.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-forest-800"
      >
        <ArrowLeft className="h-4 w-4 text-gold-400" />
        Back to Homepage
      </Link>
    </div>
  );
}
