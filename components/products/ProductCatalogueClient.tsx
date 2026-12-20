"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  ALL_SIZES,
  PRODUCTS,
  type ProductCategory,
} from "@/data/products";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";

interface ProductCatalogueClientProps {
  initialCategory?: "all" | ProductCategory;
  lockCategory?: boolean;
}

export function ProductCatalogueClient({
  initialCategory = "all",
  lockCategory = false,
}: ProductCatalogueClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | ProductCategory>(initialCategory);
  const [size, setSize] = useState<string>("all");

  const availableSizes = useMemo(() => {
    const base =
      category === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category);
    return Array.from(new Set(base.map((p) => p.sizeInches))).sort(
      (a, b) => a - b
    );
  }, [category]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (size !== "all" && product.sizeInches !== Number(size)) return false;
      if (q) {
        const haystack = [
          product.name,
          product.categoryLabel,
          product.sizeLabel,
          product.application,
          product.description,
          product.material,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [query, category, size]);

  const hasActiveFilters =
    query.trim() !== "" ||
    (!lockCategory && category !== initialCategory) ||
    size !== "all";

  const resetFilters = () => {
    setQuery("");
    if (!lockCategory) setCategory("all");
    setSize("all");
  };

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="rounded-3xl border border-border-warm bg-beige-soft p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by size, plate, bowl, or use..."
              aria-label="Search products"
              className="min-h-[44px] w-full rounded-full border border-border-warm bg-white py-2.5 pr-4 pl-10 text-base text-ink placeholder:text-ink-muted/70 transition focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 sm:text-sm"
            />
          </div>

          {/* Category + Size Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {!lockCategory && (
              <div
                role="tablist"
                aria-label="Filter by category"
                className="inline-flex rounded-full border border-border-warm bg-white p-1"
              >
                {(
                  [
                    { value: "all", label: "All" },
                    { value: "plates", label: "Plates" },
                    { value: "bowls", label: "Bowls" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="tab"
                    aria-selected={category === opt.value}
                    onClick={() => {
                      setCategory(opt.value);
                      setSize("all");
                    }}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm",
                      category === opt.value
                        ? "bg-forest text-white shadow-xs"
                        : "text-ink-muted hover:text-forest-dark"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="h-4 w-4 text-earth"
                aria-hidden="true"
              />
              <label htmlFor="size-filter" className="sr-only">
                Filter by size
              </label>
              <select
                id="size-filter"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="min-h-[40px] rounded-full border border-border-warm bg-white px-4 py-2 text-sm font-semibold text-forest-dark transition focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 sm:text-sm"
              >
                <option value="all">
                  All Sizes ({(category === "all" ? ALL_SIZES : availableSizes).length})
                </option>
                {(category === "all" ? ALL_SIZES : availableSizes).map((s) => (
                  <option key={s} value={String(s)}>
                    {s} Inches
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm/80 pt-3 text-xs text-ink-muted">
          <p aria-live="polite">
            Showing{" "}
            <span className="font-semibold text-forest-dark">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "product" : "products"}
            {category !== "all"
              ? ` in ${category === "plates" ? "Areca Leaf Plates" : "Areca Leaf Bowls"}`
              : ""}
            {size !== "all" ? ` • ${size} inches` : ""}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-forest hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-border-warm bg-beige-soft/60 px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold text-forest-dark">
            No matching products found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
            Try clearing your search term or switching to another size or
            category to browse our full range of plates and bowls.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-dark"
          >
            <RotateCcw className="h-4 w-4" />
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
}
