import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Leaf, ShieldCheck } from "lucide-react";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { buildProductSchema, createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCard } from "@/components/products/ProductCard";
import {
  ProductDetailGallery,
  ProductEnquiryControls,
} from "@/components/products/ProductDetailInteractive";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return createPageMetadata({
      title: "Product Not Found | ArunaShree Enterprises",
      description: "The requested product could not be found.",
      path: `/products/${slug}`,
    });
  }

  return createPageMetadata({
    title: product.metaTitle,
    description: product.metaDescription,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 3);
  const productSchema = buildProductSchema(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Breadcrumb bar */}
      <div className="border-b border-border-warm bg-beige-soft">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              {
                name: product.categoryLabel,
                path: `/products/${product.category}`,
              },
              { name: product.name, path: `/products/${product.slug}` },
            ]}
          />
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Gallery */}
            <div className="lg:col-span-6">
              <ProductDetailGallery product={product} />
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 rounded-2xl border border-border-warm bg-beige-soft px-4 py-3 text-forest-dark">
                  <Leaf className="h-4 w-4 shrink-0 text-leaf" />
                  <span className="font-medium">Biodegradable &amp; Compostable</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border-warm bg-beige-soft px-4 py-3 text-forest-dark">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" />
                  <span className="font-medium">Heat &amp; Water Resistant</span>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="lg:col-span-6">
              <Link
                href={`/products/${product.category}`}
                className="inline-block text-xs font-semibold tracking-[0.2em] text-earth uppercase hover:underline"
              >
                {product.categoryLabel}
              </Link>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-forest-dark sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm font-medium text-forest">
                Size: {product.sizeSpec} &bull; Material: {product.material} &bull; Origin:{" "}
                {product.countryOfOrigin}
              </p>

              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                {product.longDescription}
              </p>

              {/* Interactive Quantity + WhatsApp / Quote */}
              <ProductEnquiryControls product={product} />

              {/* Specifications Table */}
              <div className="mt-8">
                <h2 className="font-display text-2xl font-semibold text-forest-dark">
                  Product Specifications
                </h2>
                <div className="mt-4 overflow-hidden rounded-2xl border border-border-warm bg-white">
                  <dl className="divide-y divide-border-warm text-sm">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-5 sm:gap-3"
                      >
                        <dt className="font-semibold text-forest-dark sm:col-span-2">
                          {spec.label}
                        </dt>
                        <dd className="text-ink-muted sm:col-span-3">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Applications */}
              <div className="mt-8">
                <h2 className="font-display text-2xl font-semibold text-forest-dark">
                  Recommended Applications
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {product.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-2.5 text-sm text-ink-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-leaf"
                        aria-hidden="true"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="leaf-texture-bg border-t border-border-warm py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore More"
            title="Related Areca Leaf Products"
            description="Pair plates and bowls across sizes to suit full meals, snacks, desserts, and event catering."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
