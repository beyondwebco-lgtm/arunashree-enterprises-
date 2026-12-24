import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CatalogueButton } from "@/components/ui/CatalogueModal";

const CURRENT_YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="forest-texture-bg border-t border-white/10 text-beige">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-28 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & About */}
          <div className="space-y-4">
            <Link href="/" aria-label={`${COMPANY.name} home`} className="inline-block">
              <BrandLogo tone="light" />
            </Link>
            <p className="text-sm leading-relaxed text-beige/80">
              Chennai-based manufacturer and supplier of eco-friendly areca leaf
              plates and bowls crafted from naturally fallen palm leaves.
              Serving businesses and event organizers across India.
            </p>
            <div className="pt-1">
              <CatalogueButton className="inline-flex items-center gap-2 rounded-full border border-beige/30 bg-white/5 px-4 py-2 text-xs font-semibold text-beige transition hover:border-leaf-light hover:bg-white/10 hover:text-white" />
            </div>
          </div>

          {/* Column 2: Company Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-leaf-light uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Manufacturing", href: "/manufacturing" },
                { label: "Sustainability", href: "/sustainability" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-beige/80 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products & Policies */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-leaf-light uppercase">
              Products &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Areca Leaf Plates", href: "/products/plates" },
                { label: "Areca Leaf Bowls", href: "/products/bowls" },
                { label: "Request a Quote", href: "/contact#quote-form" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms and Conditions", href: "/terms-and-conditions" },
                { label: "Sitemap", href: "/sitemap" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-beige/80 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & GSTIN */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-leaf-light uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-beige/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-leaf-light"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {COMPANY.address.line1}
                  <br />
                  {COMPANY.address.line2}
                  <br />
                  {COMPANY.address.line3}
                  <br />
                  {COMPANY.address.cityStatePin}
                </address>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-leaf-light"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <a
                    href={COMPANY.primaryPhoneHref}
                    className="transition hover:text-white"
                  >
                    {COMPANY.primaryPhone}
                  </a>
                  <a
                    href={COMPANY.secondaryPhoneHref}
                    className="transition hover:text-white"
                  >
                    {COMPANY.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-leaf-light"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.emailHref}
                  className="break-all transition hover:text-white"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="pt-1 text-xs text-beige/70">
                <span className="font-semibold text-beige">GSTIN:</span>{" "}
                {COMPANY.gstin}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-beige/70 sm:flex-row sm:text-left">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY.name}. All Rights Reserved.
          </p>
          <p>Designed &amp; Developed by Beyond Webco.</p>
        </div>
      </div>
    </footer>
  );
}
