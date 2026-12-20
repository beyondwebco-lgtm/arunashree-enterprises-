import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ReceiptText,
  User,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/ui/PageHero";
import { QuotationForm } from "@/components/forms/QuotationForm";

export const metadata = createPageMetadata({
  title: "Contact Us & Request a Quote | ArunaShree Enterprises Chennai",
  description:
    "Contact ArunaShree Enterprises in Thirumudivakkam, Chennai, Tamil Nadu for bulk areca leaf plate and bowl enquiries, pricing, and Pan India supply quotations.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact ArunaShree Enterprises"
        description="Reach out for product details, pricing on enquiry, wholesale requirements, or Pan India supply assistance from our Chennai office."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />

      <section className="leaf-texture-bg py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Contact Details Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-border-warm bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-2xl font-semibold text-forest-dark">
                Business Contact Details
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Speak directly with our team by phone, email, or WhatsApp.
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-earth uppercase">
                      Contact Person
                    </p>
                    <p className="mt-0.5 font-semibold text-forest-dark">
                      {COMPANY.founder}
                    </p>
                    <p className="text-xs text-ink-muted">{COMPANY.name}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-earth uppercase">
                      Phone Numbers
                    </p>
                    <div className="mt-0.5 flex flex-col gap-1">
                      <a
                        href={COMPANY.primaryPhoneHref}
                        className="font-semibold text-forest-dark transition hover:text-forest hover:underline"
                      >
                        {COMPANY.primaryPhone} (Primary / WhatsApp)
                      </a>
                      <a
                        href={COMPANY.secondaryPhoneHref}
                        className="font-medium text-ink-muted transition hover:text-forest hover:underline"
                      >
                        {COMPANY.secondaryPhone} (Secondary)
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-earth uppercase">
                      Email Address
                    </p>
                    <a
                      href={COMPANY.emailHref}
                      className="mt-0.5 block break-all font-semibold text-forest-dark transition hover:text-forest hover:underline"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <ReceiptText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-earth uppercase">
                      GSTIN
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-forest-dark">
                      {COMPANY.gstin}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-earth uppercase">
                      Address
                    </p>
                    <address className="mt-0.5 not-italic leading-relaxed text-ink-muted">
                      {COMPANY.address.line1}
                      <br />
                      {COMPANY.address.line2}
                      <br />
                      {COMPANY.address.line3}
                      <br />
                      {COMPANY.address.cityStatePin}
                    </address>
                    <a
                      href={COMPANY.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-forest hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E6E44] px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={COMPANY.primaryPhoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-sm font-semibold text-forest transition hover:bg-beige"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </div>
            </div>
          </div>

          {/* Quotation Form */}
          <div className="lg:col-span-7">
            <QuotationForm />
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-earth uppercase">
                Location Map
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-forest-dark sm:text-3xl">
                Find Us in Thirumudivakkam, Chennai
              </h2>
            </div>
            <a
              href={COMPANY.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
            >
              Get Directions
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border-warm bg-beige shadow-card">
            <iframe
              title="ArunaShree Enterprises location map — Thirumudivakkam, Chennai"
              src={COMPANY.googleMapsEmbedUrl}
              className="h-[280px] w-full border-0 sm:h-[360px] lg:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-xs text-ink-muted">
            Map pin approximates Thiruneermalai Main Road, Vazhuthalambedu,
            Thirumudivakkam, Chennai – 600132. Please confirm the exact pin
            location before publishing or visiting.
          </p>
        </div>
      </section>
    </>
  );
}
