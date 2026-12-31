import Link from "next/link";
import { MapPin, MessageCircle, Phone, ArrowUpRight, Shield } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { InstagramIcon } from "@/components/Icons";
import type { ServiceItem, SiteSettings } from "@/lib/types";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface FooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ settings, services }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    buildGeneralEnquiryMessage(),
    settings.whatsapp_number
  );

  return (
    <footer className="relative bg-[#030509] border-t border-[#C4CCD6]/15 pt-16 pb-24 md:pb-12 overflow-hidden">
      {/* Subtle studio blue rim reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[760px] rounded-full bg-[#1769FF]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#C4CCD6]/12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark />
            <p className="font-mono-spec text-[11px] tracking-[0.22em] uppercase text-[#8FCBFF]">
              {settings.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#8994A5] max-w-sm">
              Coimbatore&apos;s automotive accessories and customization showroom dedicated to
              precision fitment, refined cabin upgrades, and clean installation standards.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#1769FF]/50 bg-[#1769FF]/15 px-3.5 py-2 text-xs font-medium tracking-wider uppercase text-white transition-all hover:bg-[#1769FF]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#8FCBFF]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#C4CCD6]/20 bg-[#080D17] px-3.5 py-2 text-xs font-medium tracking-wider uppercase text-[#C4CCD6] transition-colors hover:border-[#8FCBFF]/50 hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#8FCBFF]" />
                <span>{settings.instagram_handle}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-spec text-[11px] tracking-[0.22em] uppercase text-[#C4CCD6]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#8994A5]">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/#about" },
                { label: "Services", href: "/services" },
                { label: "Products", href: "/products" },
                { label: "Our Work", href: "/gallery" },
                { label: "Reviews", href: "/#reviews" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#8FCBFF]"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-spec text-[11px] tracking-[0.22em] uppercase text-[#C4CCD6]">
              Showroom Services
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#8994A5]">
              {services.slice(0, 10).map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="transition-colors hover:text-[#8FCBFF] line-clamp-1"
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-spec text-[11px] tracking-[0.22em] uppercase text-[#C4CCD6]">
              Showroom Contact
            </h3>
            <div className="space-y-3 text-sm text-[#8994A5]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#1769FF] shrink-0 mt-1" />
                <p className="leading-relaxed text-[#C4CCD6]/90">{settings.address}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#1769FF] shrink-0 mt-1" />
                <div className="flex flex-col space-y-1 font-mono-spec text-xs">
                  <a
                    href={`tel:${settings.primary_phone.replace(/\s+/g, "")}`}
                    className="text-white hover:text-[#8FCBFF] transition-colors"
                  >
                    {settings.primary_phone}
                  </a>
                  {settings.secondary_phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="text-[#8994A5] hover:text-[#8FCBFF] transition-colors"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>
              <a
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#8FCBFF] hover:text-white transition-colors"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8994A5]">
          <p>
            © <CopyrightYear /> {settings.business_name}. All rights reserved. Coimbatore, Tamil Nadu.
          </p>
          <div className="flex items-center gap-5">
            <span>4.7 / 5 Google Rating (18 Supplied Reviews)</span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-[#8994A5]/70 hover:text-[#8FCBFF] transition-colors"
            >
              <Shield className="h-3 w-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
