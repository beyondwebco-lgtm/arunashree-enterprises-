"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

const PRODUCT_DROPDOWN = [
  { label: "All Products", href: "/products", description: "Complete catalogue of 7 SKUs" },
  { label: "Areca Leaf Plates", href: "/products/plates", description: "6, 8, 10 & 12 inch sizes" },
  { label: "Areca Leaf Bowls", href: "/products/bowls", description: "5, 6 & 8 inch round bowls" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact Us", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openMobilePath, setOpenMobilePath] = useState<string | null>(null);
  const [openProductsPath, setOpenProductsPath] = useState<string | null>(null);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = openMobilePath === pathname;
  const productsOpen = openProductsPath === pathname;
  const setMobileOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setOpenMobilePath((curr) => {
      const prev = curr === pathname;
      const next = typeof value === "function" ? value(prev) : value;
      return next ? pathname : null;
    });
  };
  const setProductsOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setOpenProductsPath((curr) => {
      const prev = curr === pathname;
      const next = typeof value === "function" ? value(prev) : value;
      return next ? pathname : null;
    });
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isProductsActive = pathname === "/products" || pathname.startsWith("/products/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!productsOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenProductsPath(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenProductsPath(null);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [productsOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-shadow duration-300",
        scrolled ? "shadow-soft" : ""
      )}
    >
      {/* Top Contact Bar */}
      <div className="bg-forest-dark text-beige">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="hidden font-medium tracking-wide text-beige/85 sm:block">
            {COMPANY.tagline} &bull; Chennai, Tamil Nadu, India
          </p>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <a
              href={COMPANY.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-beige transition hover:text-leaf-light"
            >
              <Phone className="h-3.5 w-3.5 text-leaf-light" aria-hidden="true" />
              <span>{COMPANY.primaryPhone}</span>
            </a>
            <a
              href={COMPANY.emailHref}
              className="inline-flex items-center gap-1.5 truncate text-beige transition hover:text-leaf-light"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-leaf-light" aria-hidden="true" />
              <span className="truncate">{COMPANY.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-border-warm/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Link
            href="/"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            aria-label={`${COMPANY.name} home`}
          >
            <BrandLogo />
          </Link>

          {/* Desktop single-line nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            <Link
              href="/"
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition xl:px-3.5",
                isActive("/")
                  ? "bg-forest/8 font-semibold text-forest"
                  : "text-ink hover:bg-beige hover:text-forest"
              )}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition xl:px-3.5",
                isActive("/about")
                  ? "bg-forest/8 font-semibold text-forest"
                  : "text-ink hover:bg-beige hover:text-forest"
              )}
            >
              About Us
            </Link>

            {/* Products Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="menu"
                onClick={() => setProductsOpen((prev) => !prev)}
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition xl:px-3.5",
                  isProductsActive
                    ? "bg-forest/8 font-semibold text-forest"
                    : "text-ink hover:bg-beige hover:text-forest"
                )}
              >
                <span>Products</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    productsOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {productsOpen && (
                <div
                  role="menu"
                  aria-label="Products submenu"
                  className="absolute left-0 top-full w-64 pt-2"
                >
                  <div className="overflow-hidden rounded-2xl border border-border-warm bg-white p-2 shadow-hover">
                    {PRODUCT_DROPDOWN.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setProductsOpen(false)}
                          className={cn(
                            "block rounded-xl px-4 py-2.5 transition",
                            active
                              ? "bg-beige text-forest-dark"
                              : "text-ink hover:bg-beige-soft"
                          )}
                        >
                          <span className="block text-sm font-semibold text-forest-dark">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-ink-muted">
                            {item.description}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition xl:px-3.5",
                  isActive(link.href)
                    ? "bg-forest/8 font-semibold text-forest"
                    : "text-ink hover:bg-beige hover:text-forest"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href="/contact#quote-form"
              className="whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-warm text-forest-dark transition hover:bg-beige lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-border-warm bg-white px-4 pt-3 pb-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              <Link
                href="/"
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-medium transition",
                  isActive("/")
                    ? "bg-beige font-semibold text-forest"
                    : "text-ink hover:bg-beige-soft"
                )}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-medium transition",
                  isActive("/about")
                    ? "bg-beige font-semibold text-forest"
                    : "text-ink hover:bg-beige-soft"
                )}
              >
                About Us
              </Link>

              <div>
                <button
                  type="button"
                  aria-expanded={mobileProductsOpen}
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition",
                    isProductsActive
                      ? "bg-beige font-semibold text-forest"
                      : "text-ink hover:bg-beige-soft"
                  )}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileProductsOpen && "rotate-180"
                    )}
                  />
                </button>
                {mobileProductsOpen && (
                  <div className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-border-warm pl-3">
                    {PRODUCT_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "rounded-xl px-3 py-2.5 text-sm transition",
                          pathname === item.href
                            ? "bg-beige font-semibold text-forest"
                            : "text-ink-muted hover:bg-beige-soft hover:text-forest-dark"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {NAV_LINKS.slice(2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition",
                    isActive(link.href)
                      ? "bg-beige font-semibold text-forest"
                      : "text-ink hover:bg-beige-soft"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/contact#quote-form"
                className="mt-4 inline-flex items-center justify-center rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-dark"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
