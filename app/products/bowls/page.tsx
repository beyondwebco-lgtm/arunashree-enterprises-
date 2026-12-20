import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";

export const metadata = createPageMetadata({
  title:
    "Areca Leaf Bowls (5, 6 & 8 Inch Round) | ArunaShree Enterprises Chennai",
  description:
    "100% biodegradable and compostable round areca leaf bowls in 5, 6, and 8 inch diameters. Heat & water resistant bowls manufactured in Chennai, Tamil Nadu.",
  path: "/products/bowls",
  image: "/images/products/category-bowls.webp",
});

export default function BowlsCategoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Category"
        title="Areca Leaf Bowls"
        description="Available in 5, 6, and 8 inch diameters. Round, 100% biodegradable and compostable bowls designed for desserts, curries, salads, rice bowls, and event catering."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Areca Leaf Bowls", path: "/products/bowls" },
        ]}
      />

      <section className="leaf-texture-bg border-b border-border-warm py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
              <Image
                src="/images/products/category-bowls.webp"
                alt="Three graduated round natural brown areca leaf bowls"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-forest-dark sm:text-3xl">
              Round, Sturdy &amp; Naturally Heat Resistant
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Crafted from naturally fallen areca palm leaves with zero chemical
              treatment, our bowls bring organic warmth and reliable structure to
              hot gravies, warm desserts, rice bowls, and chilled salads.
            </p>
            <ul className="mt-5 grid gap-2.5 text-sm text-ink sm:grid-cols-2">
              {[
                "5 Inch Diameter — Desserts, sides & chutneys",
                "6 Inch Diameter — Curries, snacks & rice bowls",
                "8 Inch Diameter — Full meal bowls & salads",
                "100% Biodegradable & Compostable",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-dark"
              >
                Request Bowl Quotation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products/plates"
                className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-beige"
              >
                View Areca Leaf Plates
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogueClient initialCategory="bowls" lockCategory />
        </div>
      </section>
    </>
  );
}
