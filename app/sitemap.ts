import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
    images?: string[];
  }> = [
    {
      path: "",
      priority: 1.0,
      changeFrequency: "weekly",
      images: [
        `${SITE_URL}/images/hero/hero-dining.webp`,
        `${SITE_URL}/images/hero/about-craft.webp`,
        `${SITE_URL}/images/logo/arunashree-logo.png`,
      ],
    },
    {
      path: "/about",
      priority: 0.85,
      changeFrequency: "monthly",
      images: [`${SITE_URL}/images/hero/about-craft.webp`],
    },
    {
      path: "/products",
      priority: 0.95,
      changeFrequency: "weekly",
      images: [
        `${SITE_URL}/images/products/category-plates.webp`,
        `${SITE_URL}/images/products/category-bowls.webp`,
      ],
    },
    {
      path: "/products/plates",
      priority: 0.9,
      changeFrequency: "weekly",
      images: [`${SITE_URL}/images/products/category-plates.webp`],
    },
    {
      path: "/products/bowls",
      priority: 0.9,
      changeFrequency: "weekly",
      images: [`${SITE_URL}/images/products/category-bowls.webp`],
    },
    {
      path: "/manufacturing",
      priority: 0.8,
      changeFrequency: "monthly",
      images: [`${SITE_URL}/images/manufacturing/cleaning-drying.webp`],
    },
    {
      path: "/sustainability",
      priority: 0.8,
      changeFrequency: "monthly",
      images: [`${SITE_URL}/images/sustainability/nature-compost.webp`],
    },
    {
      path: "/contact",
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      path: "/sitemap",
      priority: 0.4,
      changeFrequency: "monthly",
    },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly",
    },
    {
      path: "/terms-and-conditions",
      priority: 0.3,
      changeFrequency: "yearly",
    },
  ];

  const productRoutes = PRODUCTS.map((product) => ({
    path: `/products/${product.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
    images: [`${SITE_URL}${product.image}`],
  }));

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images ? { images: route.images } : {}),
  }));
}
