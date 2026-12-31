"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import type { GalleryItem } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface LightboxGalleryItem extends GalleryItem {
  isInspiration?: boolean;
  categoryLabel?: string;
}

interface GalleryLightboxProps {
  items: LightboxGalleryItem[];
  activeIndex: number | null;
  whatsappNumber: string;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  whatsappNumber,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  const item = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && items.length > 1) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight" && items.length > 1) {
        onSelectIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  const activeImageSrc = item
    ? item.is_before_after
      ? item.after_image_url || item.image_url
      : item.image_url
    : "";

  return (
    <AnimatePresence>
      {item && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030509]/96 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-sm border border-[#C4CCD6]/25 bg-[#080D17] text-white hover:border-[#1769FF]"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous project"
                className="flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-sm border border-[#C4CCD6]/25 bg-[#080D17]/90 text-white hover:border-[#1769FF]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Next project"
                className="flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-sm border border-[#C4CCD6]/25 bg-[#080D17]/90 text-white hover:border-[#1769FF]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="w-full max-w-4xl space-y-5">
            {item.is_before_after && item.before_image_url && item.after_image_url ? (
              <BeforeAfterSlider
                beforeUrl={item.before_image_url}
                afterUrl={item.after_image_url}
                title={item.title}
              />
            ) : (
              <div className="relative overflow-hidden rounded-sm border border-[#C4CCD6]/20 bg-[#080D17] h-[54vh] sm:h-[68vh] w-full">
                <Image
                  src={activeImageSrc}
                  alt={item.caption || item.title}
                  fill
                  unoptimized={activeImageSrc.startsWith("/api/media/")}
                  sizes="(max-width: 768px) 95vw, 900px"
                  className="object-contain"
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C4CCD6]/15 pt-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono-spec text-[11px] tracking-[0.2em] uppercase text-[#8FCBFF]">
                    {item.category}
                    {item.vehicle_model ? ` • ${item.vehicle_model}` : ""}
                    {items.length > 1 ? ` • ${activeIndex + 1} / ${items.length}` : ""}
                  </p>
                  <span
                    className={`rounded-sm border px-2 py-0.5 font-mono-spec text-[9px] tracking-[0.16em] uppercase ${
                      item.isInspiration
                        ? "border-[#C4CCD6]/25 bg-[#080D17] text-[#C4CCD6]"
                        : "border-[#1769FF]/50 bg-[#1769FF]/15 text-[#8FCBFF]"
                    }`}
                  >
                    {item.isInspiration ? "Studio Reference" : "Verified Build"}
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium text-white">
                  {item.title}
                </h3>
                {(item.caption || item.description) && (
                  <p className="text-sm text-[#8994A5]">
                    {item.caption || item.description}
                  </p>
                )}
              </div>

              <a
                href={buildWhatsAppUrl(
                  item.isInspiration
                    ? `Hello 4 LINE CAR DECORS, I viewed the "${item.category}" visual showcase on your gallery. Please share real completed build photos and pricing for my vehicle.`
                    : `Hello 4 LINE CAR DECORS, I saw "${item.title}" in your gallery and would like a quote for a similar upgrade.`,
                  whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#1769FF]/90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{item.isInspiration ? "Request Workshop Photos" : "Enquire Similar Build"}</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
