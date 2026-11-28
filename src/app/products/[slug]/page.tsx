import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Globe2, Package, Ship } from "lucide-react";
import { COMMODITIES, getCommodityBySlug } from "@/data/products";
import { RfqForm } from "@/components/RfqForm";
import { ProductCard } from "@/components/ProductCard";
import { CommodityImage } from "@/components/CommodityImage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COMMODITIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const commodity = getCommodityBySlug(slug);
  if (!commodity) return { title: "Commodity Not Found" };

  return {
    title: commodity.name,
    description: commodity.tagline,
  };
}

export default async function CommodityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const commodity = getCommodityBySlug(slug);

  if (!commodity) {
    notFound();
  }

  const others = COMMODITIES.filter((c) => c.slug !== commodity.slug);
  const related = [
    ...others.filter((c) => c.category === commodity.category),
    ...others.filter((c) => c.category !== commodity.category),
  ].slice(0, 3);

  return (
    <div className="bg-cream-50 pb-20">
      {/* Breadcrumb Bar */}
      <div className="border-b border-cream-200 bg-white">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between px-4 py-4 sm:px-6 lg:px-10 xl:px-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Commodities
          </Link>
          <span className="rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-600">
            {commodity.priorityBadge}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <section className="mx-auto max-w-[1480px] px-4 pt-10 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Photo + Overview */}
          <div className="space-y-8 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-forest-950 shadow-md">
              <CommodityImage
                commodity={commodity}
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>

            <div>
              <div className="text-sm font-semibold italic text-forest-700">
                {commodity.botanicalName}
              </div>
              <h1 className="mt-1 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
                {commodity.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {commodity.description}
              </p>
            </div>

            {/* Quick Logistics Highlights */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <Globe2 className="h-5 w-5 text-gold-600" />
                <div className="mt-2 text-xs font-medium text-slate-500">
                  Sourcing Region
                </div>
                <div className="mt-0.5 text-sm font-bold text-forest-950">
                  {commodity.origin}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <Package className="h-5 w-5 text-gold-600" />
                <div className="mt-2 text-xs font-medium text-slate-500">
                  Export Packaging
                </div>
                <div className="mt-0.5 text-sm font-bold text-forest-950">
                  {commodity.packaging}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <Ship className="h-5 w-5 text-gold-600" />
                <div className="mt-2 text-xs font-medium text-slate-500">
                  20ft FCL Load
                </div>
                <div className="mt-0.5 text-sm font-bold text-forest-950">
                  {commodity.containerLoad}
                </div>
              </div>
            </div>

            {/* Technical Spec Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-forest-950 px-6 py-4 text-white">
                <h2 className="text-base font-bold">
                  Technical Export Specifications
                </h2>
              </div>
              <dl className="divide-y divide-slate-100">
                {commodity.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 sm:self-center">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-semibold text-forest-950 sm:col-span-2">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Applications */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-forest-950">
                Key Industrial &amp; Commercial Applications
              </h2>
              <ul className="mt-4 space-y-2.5">
                {commodity.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Pre-filled RFQ Form */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <RfqForm defaultCommodity={commodity.name} compact />
            </div>
          </div>
        </div>

        {/* Related Commodities */}
        <div className="mt-20 border-t border-cream-200 pt-14">
          <h2 className="font-serif text-2xl font-bold text-forest-950 sm:text-3xl">
            Explore Other Export Commodities
          </h2>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} commodity={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
