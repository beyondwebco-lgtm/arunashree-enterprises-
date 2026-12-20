"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[580px] items-center overflow-hidden bg-forest-dark text-white sm:min-h-[640px] lg:min-h-[700px]">
      {/* Animated subtle background image */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero/hero-dining.webp"
          alt="Eco-friendly natural brown areca leaf plates and bowls arranged on a linen dining table with tropical palm foliage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Rich readability scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0d2419]/92 via-[#102d20]/76 to-[#102d20]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0d2419]/55 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-beige/30 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-beige backdrop-blur-xs uppercase"
          >
            <Leaf className="h-3.5 w-3.5 text-leaf-light" />
            {COMPANY.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
          >
            Eco-Friendly Areca Leaf Plates &amp; Bowls
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-beige/90 sm:text-lg"
          >
            Naturally crafted from fallen areca palm leaves, our sustainable
            disposable tableware combines durability, functionality and
            environmental responsibility.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-sm font-medium tracking-wide text-leaf-light"
          >
            Manufacturer &amp; Supplier Based in Chennai, India
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-semibold text-forest-dark shadow-soft transition hover:bg-white"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:border-white hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              Request a Quote
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
