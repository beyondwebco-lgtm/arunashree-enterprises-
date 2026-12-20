import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FlaskConicalOff,
  Leaf,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createPageMetadata({
  title: "Sustainability | ArunaShree Enterprises — Natural Areca Leaf Tableware",
  description:
    "Explore how ArunaShree Enterprises turns naturally fallen areca palm leaves into chemical-free, biodegradable, and compostable disposable plates and bowls.",
  path: "/sustainability",
  image: "/images/sustainability/nature-compost.webp",
});

const PILLARS = [
  {
    icon: Sprout,
    title: "Made from Naturally Fallen Areca Leaves",
    description:
      "We use naturally fallen and dried areca palm leaf sheaths as our raw material—putting an abundant natural leaf to practical use without harvesting living trees for tableware.",
  },
  {
    icon: FlaskConicalOff,
    title: "Chemical-Free Molding",
    description:
      "Our plates and bowls are shaped using heat and pressure without chemical treatment, coatings, or artificial dyes during the molding stage.",
  },
  {
    icon: Recycle,
    title: "Biodegradable & Compostable Tableware",
    description:
      "Because they consist purely of natural palm leaf fiber, our disposable tableware breaks down organically and is suited for composting after use.",
  },
  {
    icon: ShieldCheck,
    title: "Alternative to Conventional Plastic Tableware",
    description:
      "Areca leaf plates and bowls give caterers, restaurants, events, and distributors a sturdy, heat- and water-resistant substitute for conventional single-use plastic disposables.",
  },
  {
    icon: Sparkles,
    title: "Natural Appearance and Practical Functionality",
    description:
      "Every piece showcases subtle, one-of-a-kind earthy brown grain striations while offering firm support for full meals, gravies, desserts, and hot food servings.",
  },
  {
    icon: Leaf,
    title: "Responsible Manufacturing Approach",
    description:
      "From mindful material selection to straightforward, honest product claims without exaggerated statistics, sustainability guides how we operate and serve our buyers.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="Better for Your Table. Better for the Planet."
        description="Honest, practical eco-friendly tableware crafted from naturally fallen areca palm leaves—biodegradable, compostable, and molded without chemical treatment."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Sustainability", path: "/sustainability" },
        ]}
      />

      {/* Editorial Intro */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
              <Image
                src="/images/sustainability/nature-compost.webp"
                alt="Natural biodegradable areca leaf plate resting on rich soil beside young green sprouts"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-earth uppercase">
              A Simple, Grounded Choice
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-forest-dark sm:text-4xl">
              Turning Fallen Palm Leaves Into Purposeful Tableware
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Rather than relying on conventional single-use plastic plates and
              bowls, naturally fallen areca palm leaves can be cleaned, dried,
              and heat-molded into dependable serving ware. Each finished plate
              and bowl balances everyday convenience with a natural return to
              earth.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              At ArunaShree Enterprises, we focus on straightforward facts:
              natural fallen leaves, heat-and-pressure molding without chemical
              treatment, sturdy heat- and water-resistant usability, and
              biodegradable, compostable disposal.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="leaf-texture-bg border-y border-border-warm py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Environmental Benefits"
            title="Six Reasons to Choose Areca Leaf"
            description="Practical advantages for dining tables, catering counters, and environmentally conscious organizations across India."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={(idx % 3) * 0.06}>
                  <div className="flex h-full flex-col rounded-3xl border border-border-warm bg-white p-7 shadow-card">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-forest-dark">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Strip */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-forest-dark sm:text-3xl">
              Natural Drying &amp; Thoughtful Preparation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Cleaning and drying fallen sheaths naturally prepares each leaf
              for heat-and-pressure molding while highlighting its organic grain
              and earthy brown tone. Ready to switch your next event or
              food-service setup to natural tableware?
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-white px-6 py-3 text-sm font-semibold text-forest transition hover:bg-beige"
              >
                Request a Quote
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
              <Image
                src="/images/manufacturing/cleaning-drying.webp"
                alt="Illustrative view of cleaned golden-brown areca palm leaves drying naturally outdoors"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
