import { Info } from "lucide-react";
import { instituteData } from "@/data/institute";

export function DemoBanner() {
  if (!instituteData.isDemoMode) {
    return null;
  }

  return (
    <div
      role="note"
      aria-label="Demo website notice"
      className="bg-navy-deep text-ivory/90 text-xs sm:text-sm border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center">
        <Info className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
        <span>
          Demo preview — placeholder contact details, results, and testimonials. No real
          enquiries are sent and search indexing is disabled.
        </span>
      </div>
    </div>
  );
}
