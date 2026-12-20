"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, MessageCircle, X } from "lucide-react";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface CatalogueModalContextValue {
  openCatalogueModal: () => void;
}

const CatalogueModalContext = createContext<CatalogueModalContextValue>({
  openCatalogueModal: () => {},
});

export function useCatalogueModal() {
  return useContext(CatalogueModalContext);
}

export function CatalogueModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const openCatalogueModal = useCallback(() => {
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const whatsappUrl = buildWhatsAppUrl(
    "Hello ArunaShree Enterprises,\n\nPlease share your latest product catalogue with the updated Chennai address, product specifications, and pricing.\n\nThank you."
  );

  return (
    <CatalogueModalContext.Provider value={{ openCatalogueModal }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-dark/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="catalogue-modal-title"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-border-warm bg-white p-6 shadow-hover sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close catalogue dialog"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-ink-muted transition hover:bg-beige hover:text-forest-dark"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                <FileText className="h-6 w-6" />
              </div>
              <h2
                id="catalogue-modal-title"
                className="mt-4 pr-8 text-2xl font-semibold text-forest-dark"
              >
                Product Brochure Update
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {COMPANY.catalogue.pendingMessage}
              </p>
              <div className="mt-5 rounded-2xl border border-border-warm bg-beige-soft p-4 text-xs leading-relaxed text-ink-muted">
                <p className="font-semibold text-forest-dark">
                  Updated Registered Address:
                </p>
                <p className="mt-1">{COMPANY.address.full}</p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-dark active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Request Catalogue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-border-warm px-5 py-3 text-sm font-semibold text-ink transition hover:bg-beige"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CatalogueModalContext.Provider>
  );
}

interface CatalogueButtonProps {
  className?: string;
  label?: string;
  showIcon?: boolean;
}

export function CatalogueButton({
  className,
  label = "Download Product Catalogue",
  showIcon = true,
}: CatalogueButtonProps) {
  const { openCatalogueModal } = useCatalogueModal();

  if (COMPANY.catalogue.isPubliclyAvailable) {
    return (
      <a href={COMPANY.catalogue.pdfPath} download className={className}>
        {showIcon && <Download className="h-4 w-4 shrink-0" />}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button type="button" onClick={openCatalogueModal} className={className}>
      {showIcon && <Download className="h-4 w-4 shrink-0" />}
      <span>{label}</span>
    </button>
  );
}
