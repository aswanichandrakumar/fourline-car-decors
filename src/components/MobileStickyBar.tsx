"use client";

import { MessageCircle, Phone } from "lucide-react";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface MobileStickyBarProps {
  primaryPhone: string;
  whatsappNumber: string;
}

export function MobileStickyBar({ primaryPhone, whatsappNumber }: MobileStickyBarProps) {
  const waHref = buildWhatsAppUrl(buildGeneralEnquiryMessage(), whatsappNumber);

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[#C4CCD6]/15 bg-[#030509]/95 backdrop-blur-md px-3 py-2.5">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
          className="flex items-center justify-center gap-2 rounded-sm border border-[#C4CCD6]/25 bg-[#101722] py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white active:scale-[0.99]"
        >
          <Phone className="h-3.5 w-3.5 text-[#8FCBFF]" />
          <span>Call Now</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-sm bg-[#1769FF] py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white shadow-[0_0_20px_rgba(23,105,255,0.45)] active:scale-[0.99]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
