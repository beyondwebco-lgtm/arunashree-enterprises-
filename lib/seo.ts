import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/data/company";
import type { Product } from "@/data/products";

export const DEFAULT_KEYWORDS = [
  "Areca Leaf Plate Manufacturers in Chennai",
  "Areca Leaf Bowl Manufacturers in Chennai",
  "Areca Leaf Plates Suppliers in Tamil Nadu",
  "Areca Leaf Products Manufacturer in India",
  "Eco-Friendly Disposable Plates Chennai",
  "Areca Leaf Plates Wholesale Chennai",
  "Palm Leaf Plates Manufacturers",
  "Biodegradable Plates and Bowls Suppliers",
  "Areca Leaf Products Suppliers in India",
  "Areca Leaf Plates Manufacturer in Thirumudivakkam",
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/images/hero/hero-dining.webp",
  keywords = DEFAULT_KEYWORDS,
  type = "website",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  const ogImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: COMPANY.name,
      locale: "en_IN",
      type,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${COMPANY.name} — Eco-Friendly Areca Leaf Plates and Bowls`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/arunashree-logo.png`,
    email: COMPANY.email,
    telephone: COMPANY.primaryPhone,
    foundingDate: "2026-02",
    founder: {
      "@type": "Person",
      name: COMPANY.founder,
    },
    taxID: COMPANY.gstin,
    areaServed: "IN",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No. 7A, Perumal Nagar, Thiruneermalai Main Road, Vazhuthalambedu, Thirumudivakkam",
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.postalCode,
      addressCountry: COMPANY.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.primaryPhone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "ta"],
      },
      {
        "@type": "ContactPoint",
        telephone: COMPANY.secondaryPhone,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "ta"],
      },
    ],
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    description:
      "Chennai-based manufacturer and supplier of eco-friendly areca leaf plates and bowls offering natural disposable tableware across India.",
    image: `${SITE_URL}/images/hero/hero-dining.webp`,
    url: SITE_URL,
    telephone: COMPANY.primaryPhone,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No. 7A, Perumal Nagar, Thiruneermalai Main Road, Vazhuthalambedu, Thirumudivakkam",
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.postalCode,
      addressCountry: COMPANY.address.country,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    hasMap: COMPANY.googleMapsUrl,
    priceRange: "Enquiry Based",
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildProductSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.longDescription,
    image: [`${SITE_URL}${product.image}`],
    category: product.categoryLabel,
    material: product.material,
    color: product.color,
    countryOfOrigin: {
      "@type": "Country",
      name: product.countryOfOrigin,
    },
    brand: {
      "@type": "Brand",
      name: COMPANY.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: COMPANY.name,
    },
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
}
