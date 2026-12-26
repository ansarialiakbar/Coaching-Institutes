import { Phone, MessageCircle } from "lucide-react";
import { instituteData, getWhatsAppUrl } from "@/data/institute";

/**
 * Always-visible bottom contact bar on mobile viewports for instant call and WhatsApp enquiries.
 */
export function MobileStickyBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-paper border-t border-stone px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(16,32,58,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={instituteData.contact.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-3 py-3 text-sm font-semibold text-ivory active:bg-navy-deep transition-colors min-h-[44px]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-3 py-3 text-sm font-semibold text-white active:bg-whatsapp-hover transition-colors min-h-[44px]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
