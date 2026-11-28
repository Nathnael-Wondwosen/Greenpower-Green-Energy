import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Oilseeds & Export Commodities",
  description:
    "Browse Ethiopian Red Kidney Beans, Non-GMO Soybeans, Sesame, Niger Seed, Flaxseed, Groundnuts, pulses & cereals, coffee & tea, spices, frankincense and horticulture exports.",
};

export default function ProductsPage() {
  return (
    <div className="bg-cream-50 pb-20">
      <section className="bg-forest-950 py-16 text-white">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Export Commodity Catalog
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Kidney Beans, Soybeans &amp; Ethiopian Oilseeds
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-emerald-100/80 sm:text-base">
            Our flagship Kidney Beans and Non-GMO Soybeans come first, then
            Ethiopia&apos;s finest export oilseeds, followed by pulses &amp;
            cereals, coffee &amp; tea, pepper &amp; spices, frankincense &amp;
            gums, and fresh produce, flowers &amp; seeds.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-4 pt-12 sm:px-6 lg:px-10 xl:px-12">
        <CatalogBrowser />
      </section>
    </div>
  );
}
