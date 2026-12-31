"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import type { BrandItem } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface BrandsSectionProps {
  brands: BrandItem[];
  whatsappNumber: string;
}

export function BrandsSection({ brands, whatsappNumber }: BrandsSectionProps) {
  if (brands.length === 0) return null;

  return (
    <section className="relative bg-[#030509] py-16 sm:py-20 border-t border-[#C4CCD6]/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#1769FF]" />
                <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                  Featured Equipment Lines
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.03em] text-white uppercase">
                Curated Automotive Brands
              </h2>
            </div>
            <p className="text-xs text-[#8994A5] max-w-md">
              Monochrome brand directory — contact our Coimbatore showroom to confirm current
              in-stock models and compatibility. No unauthorized brand claims are implied.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {brands.map((brand, idx) => (
            <motion.a
              key={brand.id}
              href={buildWhatsAppUrl(
                `Hello 4 LINE CAR DECORS, please confirm current availability and compatible models for ${brand.name} products.`,
                whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group rounded-sm border border-[#C4CCD6]/15 bg-[#080D17]/80 p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:border-[#8FCBFF]/50 hover:bg-[#101722]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl sm:text-3xl font-bold tracking-[0.24em] uppercase text-[#C4CCD6] transition-colors group-hover:text-white">
                  {brand.name}
                </span>
                <span className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[#8FCBFF] opacity-80 group-hover:opacity-100">
                  {brand.verification_status === "confirmed" ? "Confirmed" : "Enquire"}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#8994A5]">
                {brand.category_note || "Enquire for current models and installation fitment."}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
