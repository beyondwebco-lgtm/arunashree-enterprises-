"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ExternalLink, MessageCircle } from "lucide-react";
import { PRODUCTS, type ProductCategory } from "@/data/products";
import { buildQuotationMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface QuotationFormProps {
  defaultCategory?: ProductCategory | "";
  defaultProduct?: string;
  defaultQuantity?: string;
  title?: string;
  description?: string;
}

interface FormState {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  category: string;
  product: string;
  quantity: string;
  city: string;
  requirements: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

function QuotationFormInner({
  defaultCategory = "",
  defaultProduct = "",
  defaultQuantity = "",
  title = "Request a Quotation",
  description = "Share your requirement below. Submitting opens WhatsApp with your pre-filled enquiry sent to +91 90003 33097.",
}: QuotationFormProps) {
  const searchParams = useSearchParams();
  const slugParam = searchParams.get("product");
  const qtyParam = searchParams.get("qty");
  const matchedProduct = slugParam
    ? PRODUCTS.find((p) => p.slug === slugParam)
    : undefined;

  const [form, setForm] = useState<FormState>(() => ({
    name: "",
    companyName: "",
    phone: "",
    email: "",
    category: matchedProduct?.category ?? defaultCategory,
    product: matchedProduct?.name ?? defaultProduct,
    quantity: qtyParam ?? defaultQuantity,
    city: "",
    requirements: "",
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [openedWhatsAppUrl, setOpenedWhatsAppUrl] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (!form.category) return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === form.category);
  }, [form.category]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.companyName.trim()) next.companyName = "Please enter your company or event name.";
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      next.phone = "Please enter a valid mobile number (at least 10 digits).";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address or leave it blank.";
    }
    if (!form.category) next.category = "Please select a product category.";
    if (!form.product) next.product = "Please select a product.";
    if (!form.quantity.trim()) next.quantity = "Please enter your required quantity.";
    if (!form.city.trim()) next.city = "Please enter your delivery city.";
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => {
      if (field === "category") {
        const stillValid = PRODUCTS.some(
          (p) => p.name === prev.product && (!value || p.category === value)
        );
        return {
          ...prev,
          category: value,
          product: stillValid ? prev.product : "",
        };
      }
      return { ...prev, [field]: value };
    });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setOpenedWhatsAppUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildQuotationMessage({
      name: form.name,
      companyName: form.companyName,
      phone: form.phone,
      email: form.email,
      category:
        form.category === "plates"
          ? "Areca Leaf Plates"
          : form.category === "bowls"
          ? "Areca Leaf Bowls"
          : "",
      product: form.product,
      quantity: form.quantity,
      city: form.city,
      requirements: form.requirements,
    });

    const url = buildWhatsAppUrl(message);
    setOpenedWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputBase =
    "mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/60 transition focus:outline-none focus:ring-2 sm:text-sm";
  const inputOk = "border-border-warm focus:border-forest focus:ring-forest/15";
  const inputErr = "border-red-500 focus:border-red-600 focus:ring-red-200";

  return (
    <div
      id="quote-form"
      className="scroll-mt-28 rounded-3xl border border-border-warm bg-white p-6 shadow-soft sm:p-8 lg:p-10"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-forest-dark sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="q-name" className="block text-xs font-semibold text-forest-dark">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="q-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Your full name"
              className={`${inputBase} ${errors.name ? inputErr : inputOk}`}
            />
            {errors.name && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-company" className="block text-xs font-semibold text-forest-dark">
              Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="q-company"
              type="text"
              autoComplete="organization"
              value={form.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              placeholder="Business, hotel, or event name"
              className={`${inputBase} ${errors.companyName ? inputErr : inputOk}`}
            />
            {errors.companyName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.companyName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-phone" className="block text-xs font-semibold text-forest-dark">
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              id="q-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+91 98765 43210"
              className={`${inputBase} ${errors.phone ? inputErr : inputOk}`}
            />
            {errors.phone && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-email" className="block text-xs font-semibold text-forest-dark">
              Email Address <span className="font-normal text-ink-muted">(Optional)</span>
            </label>
            <input
              id="q-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="name@company.com"
              className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
            />
            {errors.email && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-category" className="block text-xs font-semibold text-forest-dark">
              Product Category <span className="text-red-600">*</span>
            </label>
            <select
              id="q-category"
              value={form.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className={`${inputBase} ${errors.category ? inputErr : inputOk}`}
            >
              <option value="">Select category</option>
              <option value="plates">Areca Leaf Plates</option>
              <option value="bowls">Areca Leaf Bowls</option>
            </select>
            {errors.category && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.category}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-product" className="block text-xs font-semibold text-forest-dark">
              Product Name <span className="text-red-600">*</span>
            </label>
            <select
              id="q-product"
              value={form.product}
              onChange={(e) => handleChange("product", e.target.value)}
              className={`${inputBase} ${errors.product ? inputErr : inputOk}`}
            >
              <option value="">Select product</option>
              {filteredProducts.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.product && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.product}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-quantity" className="block text-xs font-semibold text-forest-dark">
              Required Quantity <span className="text-red-600">*</span>
            </label>
            <input
              id="q-quantity"
              type="text"
              value={form.quantity}
              onChange={(e) => handleChange("quantity", e.target.value)}
              placeholder="e.g., 1,000 pieces"
              className={`${inputBase} ${errors.quantity ? inputErr : inputOk}`}
            />
            {errors.quantity && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.quantity}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="q-city" className="block text-xs font-semibold text-forest-dark">
              Delivery City <span className="text-red-600">*</span>
            </label>
            <input
              id="q-city"
              type="text"
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="e.g., Chennai, Bengaluru, Hyderabad"
              className={`${inputBase} ${errors.city ? inputErr : inputOk}`}
            />
            {errors.city && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.city}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="q-req" className="block text-xs font-semibold text-forest-dark">
            Additional Requirements
          </label>
          <textarea
            id="q-req"
            rows={4}
            value={form.requirements}
            onChange={(e) => handleChange("requirements", e.target.value)}
            placeholder="Share mixed size needs, event date, or packaging preferences..."
            className={`${inputBase} ${inputOk} resize-y`}
          />
        </div>

        <div className="rounded-2xl border border-border-warm bg-beige-soft p-4 text-xs leading-relaxed text-ink-muted">
          This website does not store form submissions on a backend server.
          Clicking the button below opens WhatsApp in a new tab with your
          prepared quotation message addressed to ArunaShree Enterprises.
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" />
          Open Quotation in WhatsApp
        </button>

        {openedWhatsAppUrl && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-leaf/40 bg-leaf/10 p-4 text-sm text-forest-dark">
            <span>
              WhatsApp message prepared. If a new tab did not open, use the
              direct link:
            </span>
            <a
              href={openedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-forest underline"
            >
              Continue to WhatsApp
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </form>
    </div>
  );
}

export function QuotationForm(props: QuotationFormProps) {
  return (
    <Suspense
      fallback={
        <div
          id="quote-form"
          className="scroll-mt-28 rounded-3xl border border-border-warm bg-white p-8 shadow-soft"
        >
          <p className="text-sm text-ink-muted">Loading quotation form...</p>
        </div>
      }
    >
      <QuotationFormInner {...props} />
    </Suspense>
  );
}
