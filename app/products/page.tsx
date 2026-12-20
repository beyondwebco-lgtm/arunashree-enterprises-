import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";
import { CatalogueButton } from "@/components/ui/CatalogueModal";

export const metadata = createPageMetadata({
  title: "All Areca Leaf Products | Plates & Bowls — ArunaShree Enterprises",
  description:
    "Browse all 7 eco-friendly areca leaf products from ArunaShree Enterprises, Chennai. Round bowls (5, 6, 8 inch) and plates (6, 8, 10, 12 inch). Search, filter, and request a quote.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalogue"
        title="Areca Leaf Plates & Bowls"
        description="Explore our complete range of seven biodegradable, heat- and water-resistant disposable tableware products. Search by keyword, category, or size."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Quick Category Switch Banner */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border-warm bg-beige p-5 sm:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold tracking-[0.18em] text-earth uppercase">
                Browse Category:
              </span>
              {PRODUCT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 py-1.5 text-xs font-semibold text-forest-dark transition hover:border-forest hover:bg-forest hover:text-white"
                >
                  {cat.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
            <CatalogueButton className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-dark" />
          </div>

          <ProductCatalogueClient initialCategory="all" />
        </div>
      </section>
    </>
  );
}
