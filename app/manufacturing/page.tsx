import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, MessageCircle } from "lucide-react";
import { MANUFACTURING_STEPS } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createPageMetadata({
  title:
    "Manufacturing Process | Areca Leaf Tableware — ArunaShree Enterprises",
  description:
    "Discover how naturally fallen areca palm leaves are cleaned, dried, molded under heat and pressure without chemicals, trimmed, inspected, and packed for Pan India supply.",
  path: "/manufacturing",
  image: "/images/manufacturing/cleaning-drying.webp",
});

export default function ManufacturingPage() {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <>
      <PageHero
        eyebrow="Manufacturing Overview"
        title="From Fallen Leaves to Functional Tableware"
        description="An honest, step-by-step overview of how naturally fallen areca palm leaf sheaths are transformed into sturdy, disposable plates and bowls without chemical treatment."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Manufacturing", path: "/manufacturing" },
        ]}
      />

      {/* Transparency Note */}
      <section className="border-b border-border-warm bg-beige">
        <div className="mx-auto flex max-w-5xl items-start gap-3 px-4 py-5 text-xs leading-relaxed text-ink-muted sm:px-6 sm:text-sm lg:px-8">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-earth"
            aria-hidden="true"
          />
          <p>
            This page presents a general overview of the areca leaf molding
            process. Images shown below are illustrative representations of
            materials and stages, not photographs of the ArunaShree Enterprises
            facility.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Six Clear Stages"
            title="How Areca Leaf Plates & Bowls Are Made"
            description="Every stage focuses on preserving the natural strength, earthy brown tone, and chemical-free character of fallen areca palm leaves."
          />

          <div className="mt-16 space-y-16 lg:space-y-24">
            {MANUFACTURING_STEPS.map((step, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <Reveal key={step.step}>
                  <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    <div
                      className={`lg:col-span-6 ${
                        reverse ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
                        <Image
                          src={step.image}
                          alt={step.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <span className="absolute top-4 left-4 rounded-full bg-forest-dark/90 px-4 py-1.5 font-sans text-xs font-bold tracking-widest text-beige">
                          STEP {step.step}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`lg:col-span-6 ${
                        reverse ? "lg:order-1" : ""
                      }`}
                    >
                      <p className="text-xs font-semibold tracking-[0.22em] text-earth uppercase">
                        Stage {step.step}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-forest-dark sm:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-ink">
                        {step.summary}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                        {step.detail}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="forest-texture-bg py-16 text-white lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Need Eco-Friendly Tableware for Your Business or Event?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-beige/85">
            Explore our seven core sizes of plates and bowls or contact us
            directly for wholesale enquiries and quotation assistance.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-semibold text-forest-dark transition hover:bg-white"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-beige/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
