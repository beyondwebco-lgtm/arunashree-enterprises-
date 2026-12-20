import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
  className?: string;
}

export function Breadcrumbs({
  items,
  tone = "light",
  className,
}: BreadcrumbsProps) {
  const schema = buildBreadcrumbSchema(items);
  const isDark = tone === "dark";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav
        aria-label="Breadcrumb"
        className={cn("flex flex-wrap items-center gap-1.5 text-xs sm:text-sm", className)}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    isDark ? "text-beige/50" : "text-ink-muted/60"
                  )}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn(
                    "font-medium",
                    isDark ? "text-beige" : "text-forest-dark"
                  )}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={cn(
                    "transition hover:underline",
                    isDark
                      ? "text-beige/75 hover:text-white"
                      : "text-ink-muted hover:text-forest"
                  )}
                >
                  {item.name}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
