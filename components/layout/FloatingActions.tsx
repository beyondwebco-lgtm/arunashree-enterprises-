"use client";

import { MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]">
      <a
        href={COMPANY.primaryPhoneHref}
        aria-label={`Call ${COMPANY.name} at ${COMPANY.primaryPhone}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-border-warm bg-white text-forest shadow-hover transition duration-200 hover:scale-105 hover:bg-beige active:scale-95 sm:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ArunaShree Enterprises on WhatsApp"
        className="group flex h-12 w-12 items-center justify-center gap-2.5 rounded-full bg-[#1E6E44] text-sm font-semibold text-white shadow-hover transition duration-200 hover:scale-[1.03] hover:bg-forest-dark active:scale-95 sm:h-13 sm:w-auto sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
