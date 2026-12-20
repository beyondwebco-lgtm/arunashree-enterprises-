import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";

export const metadata = createPageMetadata({
  title:
    "Areca Leaf Plates (6, 8, 10 & 12 Inches) | ArunaShree Enterprises Chennai",
  description:
    "Natural brown disposable areca leaf plates in 6, 8, 10, and 12 inch sizes. Sturdy, heat & water resistant plates for meals, events, and wholesale supply across India.",
  path: "/products/plates",
  image: "/images/products/category-plates.webp",
});

export default function PlatesCategoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Category"
        title="Areca Leaf Plates"
        description="Available in 6, 8, 10, and 12 inches. Sturdy, natural brown disposable plates suited for snacks, everyday meals, full dining spreads, and banquet food serving."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Areca Leaf Plates", path: "/products/plates" },
        ]}
      />

      <section className="leaf-texture-bg border-b border-border-warm py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
              <Image
                src="/images/products/category-plates.webp"
                alt="Stack of 6, 8, 10 and 12 inch natural brown areca leaf plates"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-forest-dark sm:text-3xl">
              Four Practical Sizes for Every Meal Service
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Pressed purely with heat and pressure from naturally fallen areca
              palm leaves, our plates deliver dependable rigidity for hot meals
              and gravies without chemical treatment.
            </p>
            <ul className="mt-5 grid gap-2.5 text-sm text-ink sm:grid-cols-2">
              {[
                "6 Inches — Snacks, starters & desserts",
                "8 Inches — Tiffin & light meal serving",
                "10 Inches — Full meals & dinner buffets",
                "12 Inches — Grand feasts & full thalis",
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
                Request Plate Quotation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products/bowls"
                className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-beige"
              >
                View Areca Leaf Bowls
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogueClient initialCategory="plates" lockCategory />
        </div>
      </section>
    </>
  );
}
