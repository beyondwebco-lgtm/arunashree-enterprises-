import { cn } from "@/lib/utils";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "forest-texture-bg relative overflow-hidden pt-12 pb-16 text-white sm:pt-16 sm:pb-20",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-leaf/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-earth/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-6" />
        <p className="text-xs font-semibold tracking-[0.22em] text-leaf-light uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-[clamp(1.85rem,4.6vw,3.15rem)] leading-[1.12] font-semibold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-beige/85 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
