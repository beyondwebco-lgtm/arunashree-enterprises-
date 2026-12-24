import Link from "next/link";
import { ArrowUpRight, FileCode2, Map as MapIcon } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PRODUCT_CATEGORIES, getProductsByCategory } from "@/data/products";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";

export const metadata = createPageMetadata({
  title: "Sitemap | ArunaShree Enterprises",
  description:
    "Browse the complete sitemap of ArunaShree Enterprises — company pages, areca leaf plates, areca leaf bowls, manufacturing, sustainability, and contact details.",
  path: "/sitemap",
});

const COMPANY_PAGES = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Products", href: "/products" },
  { label: "Manufacturing Process", href: "/manufacturing" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact Us & Quotation Form", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];

export default function HtmlSitemapPage() {
  const plates = getProductsByCategory("plates");
  const bowls = getProductsByCategory("bowls");

  return (
    <>
      <PageHero
        eyebrow="Navigation Index"
        title="Sitemap"
        description={`Quick overview of all pages and eco-friendly areca leaf products published on the ${COMPANY.name} website.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Sitemap", path: "/sitemap" },
        ]}
      />

      <section className="leaf-texture-bg py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Company Pages */}
            <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2.5 text-forest">
                <MapIcon className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-forest-dark">
                  Main Pages
                </h2>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm">
                {COMPANY_PAGES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-ink-muted transition hover:text-forest hover:underline"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-leaf" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areca Leaf Plates */}
            <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-forest-dark">
                <Link
                  href="/products/plates"
                  className="transition hover:text-forest"
                >
                  {PRODUCT_CATEGORIES[0].name}
                </Link>
              </h2>
              <p className="mt-1 text-xs font-medium text-earth">
                {PRODUCT_CATEGORIES[0].sizesText}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/products/plates"
                    className="inline-flex items-center gap-1.5 font-semibold text-forest transition hover:underline"
                  >
                    All Areca Leaf Plates
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
                {plates.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-ink-muted transition hover:text-forest hover:underline"
                    >
                      <span>{product.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-leaf" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areca Leaf Bowls */}
            <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-forest-dark">
                <Link
                  href="/products/bowls"
                  className="transition hover:text-forest"
                >
                  {PRODUCT_CATEGORIES[1].name}
                </Link>
              </h2>
              <p className="mt-1 text-xs font-medium text-earth">
                {PRODUCT_CATEGORIES[1].sizesText}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/products/bowls"
                    className="inline-flex items-center gap-1.5 font-semibold text-forest transition hover:underline"
                  >
                    All Areca Leaf Bowls
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
                {bowls.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-ink-muted transition hover:text-forest hover:underline"
                    >
                      <span>{product.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-leaf" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Search Engine Files */}
          <div className="mt-10 rounded-3xl border border-border-warm bg-white p-6 shadow-card sm:flex sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-3">
              <FileCode2
                className="mt-0.5 h-5 w-5 shrink-0 text-earth"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-sans text-base font-semibold text-forest-dark">
                  Search Engine Resources
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Machine-readable XML sitemap (with product images) and crawler
                  rules for Google Search Console and other search engines.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
              <a
                href="/sitemap.xml"
                className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-dark"
              >
                sitemap.xml
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/robots.txt"
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/30 bg-white px-5 py-2.5 text-xs font-semibold text-forest transition hover:bg-beige"
              >
                robots.txt
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
