import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  Calendar,
  CheckCircle2,
  Factory,
  Flame,
  FlaskConicalOff,
  Handshake,
  Leaf,
  MapPin,
  MessageCircle,
  Recycle,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import {
  COMPANY,
  INDUSTRIES_SERVED,
  MANUFACTURING_STEPS,
  WHY_CHOOSE_US,
} from "@/data/company";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { FAQ_ITEMS } from "@/data/faq";
import { createPageMetadata } from "@/lib/seo";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { HeroSection } from "@/components/home/HeroSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CatalogueButton } from "@/components/ui/CatalogueModal";

export const metadata = createPageMetadata({
  title:
    "ArunaShree Enterprises | Areca Leaf Plates & Bowls Manufacturer in Chennai",
  description:
    "ArunaShree Enterprises is a Chennai-based manufacturer and supplier of eco-friendly areca leaf plates and bowls, offering natural disposable tableware across India.",
  path: "/",
});

const HIGHLIGHT_ICONS = [Calendar, Factory, MapPin, Sprout];

const WHY_ICONS = {
  Leaf,
  Recycle,
  FlaskConicalOff,
  Flame,
  ShieldCheck,
  MapPin,
  BadgePercent,
  Handshake,
} as const;

export default function HomePage() {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <>
      {/* SECTION 1: HERO */}
      <HeroSection />

      {/* SECTION 2: BUSINESS HIGHLIGHTS */}
      <section className="relative z-10 border-b border-border-warm bg-beige">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx];
              return (
                <Reveal key={item.label} delay={idx * 0.06}>
                  <div className="flex items-start gap-4 rounded-2xl border border-border-warm/80 bg-white/80 p-5 shadow-xs backdrop-blur-xs">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-sans text-sm font-semibold text-forest-dark">
                        {item.label}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: ABOUT COMPANY */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
                <Image
                  src="/images/hero/about-craft.webp"
                  alt="Stacked natural brown areca leaf plates and bowls beside raw dried fallen palm leaf sheaths"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 rounded-2xl border border-border-warm bg-white/95 p-4 shadow-soft backdrop-blur-xs sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:max-w-xs">
                <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-earth uppercase">
                  Chennai &bull; Tamil Nadu
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-forest-dark">
                  Established in February 2026
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="pt-4 lg:col-span-6 lg:pt-0">
            <p className="text-xs font-semibold tracking-[0.22em] text-earth uppercase">
              About ArunaShree Enterprises
            </p>
            <h2 className="mt-3 text-3xl leading-[1.15] font-semibold tracking-tight text-forest-dark sm:text-4xl lg:text-[2.65rem]">
              Rooted in Nature. Committed to Quality.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                Established in February 2026, ArunaShree Enterprises is a
                Chennai-based manufacturer and supplier of high-quality areca
                leaf plates and bowls.
              </p>
              <p>
                Under the leadership of {COMPANY.founder}, the company focuses
                on sustainable manufacturing, reliable service, competitive
                pricing and delivering quality eco-friendly tableware to
                customers across India.
              </p>
              <p>
                Our products are made from naturally fallen and dried areca palm
                leaves, which are carefully molded using heat and pressure
                without chemical treatment.
              </p>
              <p>
                Our mission is to provide practical, durable and environmentally
                conscious alternatives to conventional disposable tableware.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
              >
                More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <CatalogueButton className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-beige-soft px-6 py-3 text-sm font-semibold text-forest-dark transition hover:border-forest hover:bg-beige" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: PRODUCT CATEGORIES */}
      <section className="leaf-texture-bg py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Collections"
            title="Crafted for Everyday Dining & Grand Events"
            description="Two natural product ranges molded cleanly from fallen areca palm leaves, engineered to perform across hot meals, gravies, snacks, and desserts."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {PRODUCT_CATEGORIES.map((category, idx) => (
              <Reveal key={category.id} delay={idx * 0.1}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-hover">
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-beige">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-forest-dark/85 px-3.5 py-1.5 text-xs font-semibold text-beige backdrop-blur-xs">
                      {category.count} Sizes Available
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7 sm:p-9">
                    <h3 className="text-2xl font-semibold text-forest-dark sm:text-3xl">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-earth">
                      Available Sizes: {category.sizesText}.
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {category.description}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={category.href}
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
                      >
                        Explore Collection
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED PRODUCTS (ALL 7) */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Complete Range"
              title="Featured Areca Leaf Products"
              description="Explore all seven natural brown plates and bowls. Pricing is shared transparently on enquiry for retail, catering, and wholesale needs."
            />
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-2.5 text-sm font-semibold text-forest transition hover:border-forest hover:bg-beige"
            >
              Filter &amp; Search All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={(idx % 3) * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE US */}
      <section className="leaf-texture-bg border-y border-border-warm py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why ArunaShree Enterprises"
            title="Dependable Quality, Naturally Delivered"
            description="Practical advantages designed for hospitality professionals, caterers, event planners, and eco-conscious buyers across India."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <Reveal key={item.title} delay={(idx % 4) * 0.05}>
                  <div className="h-full rounded-3xl border border-border-warm bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-leaf/50 hover:shadow-card">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-sans text-base font-semibold text-forest-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: MANUFACTURING PROCESS */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Overview of the Process"
            title="From Fallen Leaves to Functional Tableware"
            description="An illustrative step-by-step overview of how naturally fallen areca palm leaves are transformed into sturdy, disposable plates and bowls."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MANUFACTURING_STEPS.map((step, idx) => (
              <Reveal key={step.step} delay={(idx % 3) * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-beige-soft shadow-xs transition hover:shadow-card">
                  <div className="relative aspect-[16/10] overflow-hidden bg-beige">
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-forest-dark px-3 py-1 font-sans text-xs font-bold tracking-wider text-beige">
                      {step.step}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold text-forest-dark">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {step.summary}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-ink-muted">
            Images above are illustrative visual representations of the areca
            leaf manufacturing process and natural materials, not photographs of
            the ArunaShree Enterprises facility.
          </p>

          <div className="mt-8 text-center">
            <Link
              href="/manufacturing"
              className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-white px-6 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-beige"
            >
              Explore Manufacturing Process
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: INDUSTRIES WE SERVE */}
      <section className="bg-beige-soft py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Business Segments"
            title="Industries We Serve"
            description="Supplying natural, sturdy, and presentable areca leaf tableware across hospitality, catering, event, wholesale, and retail buyers."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_SERVED.map((industry, idx) => (
              <Reveal key={industry.title} delay={(idx % 4) * 0.05}>
                <article className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-3xl border border-border-warm bg-forest-dark shadow-card">
                  <Image
                    src={industry.image}
                    alt={`${industry.title} served with natural areca leaf tableware`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0d2419]/92 via-[#102d20]/50 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative p-5">
                    <h3 className="text-lg font-semibold text-white">
                      {industry.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-beige/85">
                      {industry.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: SUSTAINABILITY */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-earth uppercase">
              Sustainability Commitment
            </p>
            <h2 className="mt-3 text-3xl leading-[1.15] font-semibold tracking-tight text-forest-dark sm:text-4xl lg:text-[2.65rem]">
              Better for Your Table. Better for the Planet.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Naturally fallen areca palm leaves offer a practical raw material
              that can be shaped into sturdy, disposable tableware—helping
              hosts, caterers, and businesses choose an alternative to
              conventional plastic disposable products.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Naturally sourced material",
                "Biodegradable products",
                "Compostable tableware",
                "No chemical treatment during molding",
                "Natural texture and appearance",
                "Sturdy alternative to plastic disposables",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-ink"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-leaf"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/sustainability"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
              >
                Read About Sustainability
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
              <Image
                src="/images/sustainability/nature-compost.webp"
                alt="Natural brown biodegradable areca leaf plate resting on rich soil beside green sprouting leaves"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10: BULK ORDER CTA */}
      <section className="forest-texture-bg relative overflow-hidden py-14 text-white sm:py-20 lg:py-24">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-leaf/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-leaf-light uppercase">
            Pan India B2B Supply
          </p>
          <h2 className="mt-3 text-3xl leading-[1.15] font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Looking for a Reliable Areca Leaf Products Supplier?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-beige/85 sm:text-lg">
            Connect with ArunaShree Enterprises for product requirements,
            wholesale enquiries and quotation assistance.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-semibold text-forest-dark shadow-soft transition hover:bg-white"
            >
              Request a Bulk Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-beige/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 11: FAQ */}
      <section className="leaf-texture-bg py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Helpful Details for Buyers"
            description="Quick, accurate answers about our natural areca leaf plates, bowls, sizes, enquiries, and location."
          />
          <div className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>
    </>
  );
}
