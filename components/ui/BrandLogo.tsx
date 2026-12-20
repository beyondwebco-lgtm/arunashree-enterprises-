import { cn } from "@/lib/utils";

interface BrandLogoProps {
  tone?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ tone = "dark", className }: BrandLogoProps) {
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r="23"
          fill={isLight ? "#F5F0E5" : "#204D36"}
        />
        <path
          d="M24 8C16 14 11 23 14 34C18 33 22 30 24 26C26 30 30 33 34 34C37 23 32 14 24 8Z"
          fill={isLight ? "#204D36" : "#7A9B58"}
        />
        <path
          d="M24 10V39"
          stroke={isLight ? "#F5F0E5" : "#F5F0E5"}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M24 20L17 24M24 20L31 24M24 27L18 30M24 27L30 30"
          stroke="#F5F0E5"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M12 37C16 40 20 41 24 41C28 41 32 40 36 37"
          stroke="#A47745"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.05rem] font-semibold tracking-tight sm:text-[1.2rem]",
            isLight ? "text-white" : "text-forest-dark"
          )}
        >
          ArunaShree
        </span>
        <span
          className={cn(
            "mt-1 text-[0.58rem] font-semibold tracking-[0.26em] uppercase sm:text-[0.62rem]",
            isLight ? "text-beige/80" : "text-earth"
          )}
        >
          Enterprises
        </span>
      </span>
    </span>
  );
}
