import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  tone?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ tone = "dark", className }: BrandLogoProps) {
  const isLight = tone === "light";

  if (isLight) {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <Image
          src="/images/logo/arunashree-logo-light.png"
          alt="ArunaShree Enterprises"
          width={512}
          height={490}
          className="h-24 w-auto object-contain sm:h-28"
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2 sm:gap-2.5", className)}>
      <Image
        src="/images/logo/arunashree-mark.png"
        alt="ArunaShree Enterprises emblem"
        width={512}
        height={318}
        priority
        className="h-8 w-auto shrink-0 object-contain sm:h-10 lg:h-11"
      />
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[1.02rem] font-bold tracking-tight sm:text-[1.18rem]">
          <span className="text-[#0B3D0A]">Aruna</span>
          <span className="text-[#16910E]">Shree</span>
        </span>
        <span className="mt-0.5 text-[0.58rem] font-bold tracking-[0.22em] text-[#0B3D0A] uppercase sm:text-[0.64rem]">
          Enterprises
        </span>
      </span>
    </span>
  );
}
