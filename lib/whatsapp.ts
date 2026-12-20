import { COMPANY } from "@/data/company";

export interface QuotationPayload {
  name: string;
  companyName?: string;
  phone: string;
  email?: string;
  category?: string;
  product: string;
  quantity: string;
  city: string;
  requirements?: string;
}

export function buildQuotationMessage(data: QuotationPayload): string {
  const productLine =
    data.category && !data.product.toLowerCase().includes(data.category.toLowerCase())
      ? `${data.product}`
      : data.product;

  return [
    "Hello ArunaShree Enterprises,",
    "",
    "I would like to request a quotation for your areca leaf products.",
    "",
    `Name: ${data.name.trim()}`,
    `Company Name: ${data.companyName?.trim() || "N/A"}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email?.trim() || "N/A"}`,
    `Product: ${productLine.trim()}`,
    `Required Quantity: ${data.quantity.trim()}`,
    `Delivery City: ${data.city.trim()}`,
    `Additional Requirements: ${data.requirements?.trim() || "None"}`,
    "",
    "Please share the pricing and availability.",
    "",
    "Thank you.",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildQuickProductWhatsAppUrl(productName: string, sizeLabel?: string, quantity?: string): string {
  const detail = sizeLabel && !productName.includes(sizeLabel)
    ? `${productName} (${sizeLabel})`
    : productName;

  const lines = [
    "Hello ArunaShree Enterprises,",
    "",
    "I would like to enquire about the following product:",
    "",
    `Product: ${detail}`,
  ];

  if (quantity && quantity.trim().length > 0) {
    lines.push(`Required Quantity: ${quantity.trim()}`);
  }

  lines.push("", "Please share the pricing and availability.", "", "Thank you.");
  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    "Hello ArunaShree Enterprises,\n\nI would like to enquire about your eco-friendly areca leaf plates and bowls. Please share pricing and product availability.\n\nThank you."
  );
}
