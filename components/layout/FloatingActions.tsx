"use client";

import { MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <a
        href={COMPANY.primaryPhoneHref}
        aria-label={`Call ${COMPANY.name} at ${COMPANY.primaryPhone}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-border-warm bg-white text-forest shadow-hover transition hover:scale-105 hover:bg-beige sm:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ArunaShree Enterprises on WhatsApp"
        className="group flex h-14 items-center gap-2.5 rounded-full bg-[#1E6E44] px-4 text-sm font-semibold text-white shadow-hover transition hover:scale-[1.03] hover:bg-forest-dark"
      >
        <MessageCircle className="h-6 w-6 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
