import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  MessageCircle,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = createPageMetadata({
  title: "About Us | ArunaShree Enterprises — Chennai",
  description:
    "Learn about ArunaShree Enterprises, founded by Manju Goutham M in February 2026 in Chennai, Tamil Nadu—manufacturer and supplier of natural areca leaf plates and bowls across India.",
  path: "/about",
});

const PROFILE_ROWS = [
  { label: "Company Name", value: COMPANY.name },
  { label: "Founder", value: COMPANY.founder },
  { label: "Established", value: COMPANY.established },
  { label: "Nature of Business", value: COMPANY.natureOfBusinessShort },
  { label: "Products", value: COMPANY.productsSummary },
  { label: "Employees", value: COMPANY.employees },
  { label: "Market Covered", value: COMPANY.marketCoverage },
  { label: "GSTIN", value: COMPANY.gstin },
  { label: "Location", value: "Chennai, Tamil Nadu, India" },
  { label: "Registered Address", value: COMPANY.address.full },
];

export default function AboutPage() {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <>
      <PageHero
        eyebrow="Company Profile"
        title="About ArunaShree Enterprises"
        description="A Chennai-based manufacturer and supplier dedicated to natural, biodegradable areca leaf plates and bowls crafted without chemical treatment."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />

      {/* Company Introduction & Story */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-earth uppercase">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-forest-dark sm:text-4xl">
              Practical Eco-Friendly Tableware Rooted in Natural Craft
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                Established in February 2026 in Thirumudivakkam, Chennai,{" "}
                <strong className="font-semibold text-forest-dark">
                  {COMPANY.name}
                </strong>{" "}
                was created with a focused purpose: supplying durable, naturally
                sourced disposable tableware that serves real food-service needs
                without relying on conventional plastic.
              </p>
              <p>
                Under the leadership of founder{" "}
                <strong className="font-semibold text-forest-dark">
                  {COMPANY.founder}
                </strong>
                , our lean, hands-on team brings attentive service, transparent
                product details, and dependable B2B coordination to hotels,
                restaurants, catering companies, event planners, wholesalers, and
                retail distributors across India.
              </p>
              <p>
                Every plate and bowl in our seven-product catalogue is made from
                naturally fallen and dried areca palm leaves—cleaned, dried,
                heat-and-pressure molded, neatly trimmed, and visually checked
                before dispatch.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-soft">
              <Image
                src="/images/hero/about-craft.webp"
                alt="Natural brown areca leaf plates and bowls stacked beside dried fallen palm leaf sheaths"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="leaf-texture-bg border-y border-border-warm py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-3xl border border-border-warm bg-white p-8 shadow-card sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-earth uppercase">
                  Our Mission
                </p>
                <p className="mt-3 font-display text-2xl leading-snug font-medium text-forest-dark">
                  &ldquo;{COMPANY.mission}&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col rounded-3xl border border-border-warm bg-white p-8 shadow-card sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-earth uppercase">
                  Our Vision
                </p>
                <p className="mt-3 font-display text-2xl leading-snug font-medium text-forest-dark">
                  &ldquo;{COMPANY.vision}&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our Core Values"
            description="Five principles that shape our products, pricing conversations, and long-term buyer relationships."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY.coreValues.map((value, idx) => (
              <Reveal key={value.title} delay={(idx % 3) * 0.06}>
                <div className="h-full rounded-3xl border border-border-warm bg-beige-soft p-7 shadow-xs">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-beige">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-forest-dark">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.18}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-forest/20 bg-forest-dark p-7 text-white shadow-soft">
                <div>
                  <HeartHandshake
                    className="h-9 w-9 text-leaf-light"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    Leadership &amp; Approach
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-beige/85">
                    Founded and led by {COMPANY.founder}, ArunaShree Enterprises
                    prioritizes direct communication, honest product details,
                    and responsive enquiry support.
                  </p>
                </div>
                <Link
                  href="/manufacturing"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-light hover:underline"
                >
                  View manufacturing approach
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company Information Table */}
      <section className="leaf-texture-bg border-t border-border-warm py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Business Details"
            title="Company Information"
            description="Official corporate and registration details for ArunaShree Enterprises."
          />

          <div className="mt-10 overflow-hidden rounded-3xl border border-border-warm bg-white shadow-card">
            <dl className="divide-y divide-border-warm">
              {PROFILE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4 sm:px-8"
                >
                  <dt className="text-sm font-semibold text-forest-dark">
                    {row.label}
                  </dt>
                  <dd className="text-sm text-ink-muted sm:col-span-2">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
            >
              Browse Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-6 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-beige"
            >
              <MessageCircle className="h-4 w-4" />
              Connect on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
