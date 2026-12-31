"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { ServiceItem } from "@/lib/types";
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface ServicesSectionProps {
  services: ServiceItem[];
  whatsappNumber: string;
}

export function ServicesSection({ services, whatsappNumber }: ServicesSectionProps) {
  const [spotlightSlug, setSpotlightSlug] = useState<string>(services[0]?.slug ?? "");
  const activeSpotlight =
    services.find((s) => s.slug === spotlightSlug) ?? services[0] ?? null;

  return (
    <section
      id="services"
      className="relative bg-[#030509] py-20 sm:py-28 border-t border-[#C4CCD6]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#1769FF]" />
                <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                  Confirmed Studio Capabilities
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] text-white uppercase">
                Precision Services
              </h2>
              <p className="text-sm sm:text-base text-[#8994A5]">
                Every service is performed inside our Coimbatore workshop with tailored vehicle
                fitment and clean finishing.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-sm border border-[#C4CCD6]/25 bg-[#080D17] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-white hover:border-[#1769FF] transition-colors"
            >
              <span>All 10 Services</span>
              <ArrowUpRight className="h-4 w-4 text-[#8FCBFF]" />
            </Link>
          </div>
        </Reveal>

        {/* Interactive Atelier Spotlight Panel (Desktop & Tablet visual rhythm contrast) */}
        {activeSpotlight && (
          <Reveal className="mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-sm border border-[#C4CCD6]/15 bg-[#080D17] overflow-hidden min-w-0">
              <div className="lg:col-span-4 min-w-0 max-w-full border-b lg:border-b-0 lg:border-r border-[#C4CCD6]/12 p-4 sm:p-5 flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar">
                {services.slice(0, 5).map((svc, idx) => {
                  const selected = svc.slug === activeSpotlight.slug;
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      onClick={() => setSpotlightSlug(svc.slug)}
                      className={`shrink-0 lg:shrink text-left rounded-sm px-3.5 py-3 transition-all duration-200 border ${
                        selected
                          ? "bg-[#101722] border-[#1769FF]/70 text-white"
                          : "bg-transparent border-transparent text-[#8994A5] hover:text-white hover:bg-[#101722]/50"
                      }`}
                    >
                      <span className="font-mono-spec text-[10px] tracking-[0.2em] text-[#1769FF] mr-2.5">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xs sm:text-sm font-medium tracking-wide uppercase">
                        {svc.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto md:min-h-[380px] overflow-hidden bg-[#030509]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpotlight.slug}
                      initial={{ opacity: 0.35, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeSpotlight.image_url}
                        alt={activeSpotlight.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="object-cover object-center"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D17]/80 via-transparent to-transparent" />
                </div>

                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="font-mono-spec text-[10px] tracking-[0.22em] uppercase text-[#8FCBFF]">
                      Featured Discipline
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-white uppercase">
                      {activeSpotlight.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C4CCD6]/85">
                      {activeSpotlight.full_description}
                    </p>
                    {activeSpotlight.highlights.length > 0 && (
                      <ul className="space-y-2 pt-2">
                        {activeSpotlight.highlights.slice(0, 3).map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs text-[#8994A5]"
                          >
                            <Check className="h-3.5 w-3.5 text-[#1769FF] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/services/${activeSpotlight.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#C4CCD6]/25 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:border-[#8FCBFF]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        buildServiceEnquiryMessage(activeSpotlight.name),
                        whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#1769FF] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#1769FF]/90"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Complete 10-Service Balanced Editorial Grid (2-3-3-2 rhythm: 0 empty grid cells) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
          {services.map((service, index) => {
            const isWideRowCard = index < 2 || index >= 8;
            const waHref = buildWhatsAppUrl(
              buildServiceEnquiryMessage(service.name),
              whatsappNumber
            );
            return (
              <Reveal
                key={service.slug}
                delay={Math.min(index * 0.04, 0.25)}
                className={
                  isWideRowCard ? "lg:col-span-3 h-full" : "lg:col-span-2 h-full"
                }
              >
                <article className="group studio-card h-full rounded-sm overflow-hidden flex flex-col border border-[#C4CCD6]/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#1769FF]/55 hover:shadow-[0_24px_60px_-20px_rgba(23,105,255,0.28)]">
                  <div
                    className={`relative w-full shrink-0 overflow-hidden bg-[#030509] ${
                      isWideRowCard ? "aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={service.image_url}
                      alt={`${service.name} at 4 LINE CAR DECORS Coimbatore`}
                      fill
                      sizes={isWideRowCard ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101722] via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3.5 left-3.5 rounded-sm bg-[#030509]/85 border border-[#C4CCD6]/20 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.2em] text-[#8FCBFF]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 gap-5">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white group-hover:text-[#8FCBFF] transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#8994A5] line-clamp-3">
                        {service.short_description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#C4CCD6]/10 mt-auto">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#C4CCD6] hover:text-white transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#8FCBFF]" />
                      </Link>

                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#1769FF]/50 bg-[#1769FF]/15 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-all hover:bg-[#1769FF]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#8FCBFF]" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
