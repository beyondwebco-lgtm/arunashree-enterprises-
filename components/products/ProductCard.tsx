import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { buildQuickProductWhatsAppUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const whatsappUrl = buildQuickProductWhatsAppUrl(
    product.name,
    product.sizeLabel
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-leaf/50 hover:shadow-hover">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-beige"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3.5 left-3.5 rounded-full bg-white/92 px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-forest-dark shadow-xs backdrop-blur-xs">
          {product.sizeLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-earth uppercase">
          {product.categoryLabel}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold text-forest-dark">
          <Link
            href={`/products/${product.slug}`}
            className="transition hover:text-forest"
          >
            {product.name}
          </Link>
        </h3>
        <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-muted">
          <div className="flex items-center gap-1">
            <dt className="font-semibold text-ink">Size:</dt>
            <dd>{product.sizeSpec}</dd>
          </div>
          <div className="flex items-center gap-1">
            <dt className="font-semibold text-ink">Material:</dt>
            <dd>{product.material}</dd>
          </div>
        </dl>
        <p className="mt-3 flex-1 text-xs leading-relaxed text-ink-muted">
          Pricing available on enquiry. Biodegradable, sturdy, heat &amp; water resistant.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border-warm/80 pt-4 min-[380px]:grid-cols-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex min-h-[42px] items-center justify-center gap-1 whitespace-nowrap rounded-full border border-forest/25 bg-white px-3.5 py-2.5 text-xs font-semibold text-forest transition hover:border-forest hover:bg-beige active:scale-[0.98]"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-forest px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-dark active:scale-[0.98]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            Enquire Now
          </a>
        </div>
      </div>
    </article>
  );
}
