"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Leaf, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[520px] items-center overflow-hidden bg-forest-dark text-white sm:min-h-[600px] lg:min-h-[min(86svh,760px)]"
    >
      {/* Subtle scroll-linked parallax background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.06 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 will-change-transform"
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
        className="absolute inset-0 bg-gradient-to-r from-[#0d2419]/92 via-[#102d20]/78 to-[#102d20]/30 sm:via-[#102d20]/74 sm:to-[#102d20]/22"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0d2419]/60 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-beige/30 bg-white/10 px-3.5 py-1.5 text-[0.65rem] font-semibold tracking-wider text-beige backdrop-blur-xs uppercase sm:px-4 sm:text-xs"
          >
            <Leaf className="h-3.5 w-3.5 shrink-0 text-leaf-light" />
            <span className="truncate">{COMPANY.tagline}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-[clamp(2.05rem,5.2vw,3.85rem)] leading-[1.08] font-semibold tracking-tight text-white sm:mt-6"
          >
            Eco-Friendly Areca Leaf Plates &amp; Bowls
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-beige/90 sm:mt-5 sm:text-lg"
          >
            Naturally crafted from fallen areca palm leaves, our sustainable
            disposable tableware combines durability, functionality and
            environmental responsibility.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 text-xs font-medium tracking-wide text-leaf-light sm:mt-4 sm:text-sm"
          >
            Manufacturer &amp; Supplier Based in Chennai, India
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center"
          >
            <Link
              href="/products"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-semibold text-forest-dark shadow-soft transition hover:bg-white active:scale-[0.98] sm:w-auto"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact#quote-form"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:border-white hover:bg-white/20 active:scale-[0.98] sm:w-auto"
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
