import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";

export const metadata = createPageMetadata({
  title: "Terms and Conditions | ArunaShree Enterprises",
  description:
    "Review the terms and conditions governing the use of the ArunaShree Enterprises website, product catalogue details, and quotation enquiries.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="Please read these terms before using the ArunaShree Enterprises website and requesting product quotations."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Terms and Conditions", path: "/terms-and-conditions" },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-ink-muted sm:px-6 sm:text-base lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-earth uppercase">
            Last Updated: February 2026
          </p>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              1. Informational Purpose
            </h2>
            <p className="mt-3">
              This website is provided by {COMPANY.name} to present general
              company information and specifications for our areca leaf plates
              and bowls. Content may be updated from time to time without prior
              notice.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              2. Natural Product Variations
            </h2>
            <p className="mt-3">
              Because our plates and bowls are crafted from naturally fallen
              areca palm leaves without artificial dyes or chemical treatments,
              each piece displays slight natural variations in color, grain, and
              surface markings. Product images shown on this site are
              illustrative references.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              3. Quotations, Pricing &amp; Availability
            </h2>
            <p className="mt-3">
              This website does not display binding retail prices or process
              online payments. Pricing, availability, order quantities, dispatch
              schedules, and applicable taxes are confirmed directly via formal
              quotation after you submit an enquiry.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              4. Intellectual Property
            </h2>
            <p className="mt-3">
              All website text, layout elements, branding, and product catalogue
              content belong to {COMPANY.name} or their respective creators and
              may not be reproduced commercially without permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              5. Contact Details
            </h2>
            <p className="mt-3">
              {COMPANY.name}
              <br />
              GSTIN: {COMPANY.gstin}
              <br />
              {COMPANY.address.full}
              <br />
              Email:{" "}
              <a
                href={COMPANY.emailHref}
                className="font-semibold text-forest hover:underline"
              >
                {COMPANY.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
