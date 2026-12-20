"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, FileText, MessageCircle, X } from "lucide-react";
import type { Product } from "@/data/products";
import { buildQuickProductWhatsAppUrl } from "@/lib/whatsapp";

interface ProductDetailInteractiveProps {
  product: Product;
}

export function ProductDetailGallery({ product }: ProductDetailInteractiveProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <>
      <div className="group relative overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-card">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Zoom image of ${product.name}`}
          className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-forest-dark/85 px-3 py-1.5 text-[0.7rem] font-semibold text-white backdrop-blur-xs transition group-hover:bg-forest-dark sm:right-4 sm:bottom-4 sm:px-3.5 sm:py-2 sm:text-xs">
            <Expand className="h-3.5 w-3.5" />
            Tap to Zoom
          </span>
        </button>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-forest-dark/92 p-3 backdrop-blur-xs sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} enlarged view`}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image zoom"
              className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:top-5 sm:right-5"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[64dvh] w-full max-w-4xl overflow-hidden rounded-2xl bg-beige sm:h-[76dvh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ProductEnquiryControls({ product }: ProductDetailInteractiveProps) {
  const [quantity, setQuantity] = useState("1000 pieces");

  const whatsappUrl = buildQuickProductWhatsAppUrl(
    product.name,
    product.sizeLabel,
    quantity
  );

  return (
    <div className="mt-6 rounded-2xl border border-border-warm bg-beige-soft p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
        <div className="flex-1">
          <label
            htmlFor="detail-quantity"
            className="block text-xs font-semibold tracking-wide text-forest-dark uppercase"
          >
            Estimated Quantity
          </label>
          <input
            id="detail-quantity"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g., 500 pieces, 2,000 pieces"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-warm bg-white px-4 py-2.5 text-base text-ink transition focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 sm:text-sm"
          />
        </div>
        <p className="text-xs text-ink-muted sm:pb-3">
          Pricing shared on enquiry
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          WhatsApp Enquiry
        </a>
        <Link
          href={`/contact?product=${encodeURIComponent(product.slug)}&qty=${encodeURIComponent(quantity)}#quote-form`}
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-6 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-beige active:scale-[0.98]"
        >
          <FileText className="h-4 w-4 shrink-0" />
          Request Quotation
        </Link>
      </div>
      <p className="mt-3 text-[0.72rem] leading-relaxed text-ink-muted">
        Clicking WhatsApp Enquiry opens WhatsApp with {product.name} ({product.sizeLabel}) and your entered quantity pre-filled.
      </p>
    </div>
  );
}
