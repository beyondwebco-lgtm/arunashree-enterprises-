import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/products", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/products/plates", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/products/bowls", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/manufacturing", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/sustainability", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const productRoutes = PRODUCTS.map((product) => ({
    path: `/products/${product.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
