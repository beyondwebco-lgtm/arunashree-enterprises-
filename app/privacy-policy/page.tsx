import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";

export const metadata = createPageMetadata({
  title: "Privacy Policy | ArunaShree Enterprises",
  description:
    "Read the privacy policy for the ArunaShree Enterprises static website regarding WhatsApp enquiries, external links, and user privacy.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How ArunaShree Enterprises handles information shared through this website."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 text-sm leading-relaxed text-ink-muted sm:px-6 sm:text-base lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-earth uppercase">
            Last Updated: February 2026
          </p>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              1. Overview
            </h2>
            <p className="mt-3">
              This website is operated by {COMPANY.name} ({COMPANY.address.full})
              as an informational static catalogue showcasing our eco-friendly
              areca leaf plates and bowls. We respect your privacy and keep data
              collection to a minimum.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              2. No Backend Storage of Form Submissions
            </h2>
            <p className="mt-3">
              This website does not operate a database, backend server, user
              accounts, or payment gateway. When you complete the quotation form
              and click to submit, your browser constructs a pre-filled message
              and opens WhatsApp directly on your device so you can choose to
              send it to {COMPANY.primaryPhone}. We do not store your form
              entries on this website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              3. Third-Party Services
            </h2>
            <p className="mt-3">
              When you open WhatsApp links, email links, phone dialer links, or
              interact with the embedded Google Map on our Contact page, those
              third-party services process data according to their own privacy
              policies.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              4. Use of Information Shared Directly
            </h2>
            <p className="mt-3">
              If you contact us directly via WhatsApp, phone, or email, the
              details you provide (such as your name, company name, contact
              number, delivery city, and product requirements) will be used
              solely to respond to your enquiry, share quotations, and
              coordinate product supply.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-dark">
              5. Contact Regarding Privacy
            </h2>
            <p className="mt-3">
              If you have any questions about this Privacy Policy, please write
              to us at{" "}
              <a
                href={COMPANY.emailHref}
                className="font-semibold text-forest hover:underline"
              >
                {COMPANY.email}
              </a>{" "}
              or call{" "}
              <a
                href={COMPANY.primaryPhoneHref}
                className="font-semibold text-forest hover:underline"
              >
                {COMPANY.primaryPhone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
