import Link from "next/link";
import { ArrowLeft, Leaf, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

export default function NotFound() {
  return (
    <section className="leaf-texture-bg flex min-h-[70vh] items-center justify-center px-6 py-24">
      <div className="mx-auto max-w-xl rounded-3xl border border-border-warm bg-white/95 p-10 text-center shadow-soft sm:p-14">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-forest/10 text-forest">
          <Leaf className="h-8 w-8" />
        </div>
        <p className="text-xs font-semibold tracking-[0.22em] text-earth uppercase">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-forest-dark sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          The page you are looking for may have been moved or is unavailable.
          Explore our natural areca leaf plates and bowls or return to the
          homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full border border-forest/30 bg-white px-6 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-beige"
          >
            Explore Products
          </Link>
        </div>
        <p className="mt-8 inline-flex items-center gap-2 text-xs text-ink-muted">
          <Phone className="h-3.5 w-3.5 text-earth" />
          Need help? Call{" "}
          <a
            href={COMPANY.primaryPhoneHref}
            className="font-semibold text-forest hover:underline"
          >
            {COMPANY.primaryPhone}
          </a>
        </p>
      </div>
    </section>
  );
}
