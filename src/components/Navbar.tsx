"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, Phone, MapPin, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { InstagramIcon } from "@/components/Icons";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface NavbarProps {
  whatsappNumber: string;
  primaryPhone: string;
  address: string;
  instagramUrl: string;
  instagramHandle: string;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({
  whatsappNumber,
  primaryPhone,
  address,
  instagramUrl,
  instagramHandle,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage(), whatsappNumber);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#030509]/95 backdrop-blur-md border-b border-[#C4CCD6]/15 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            : "bg-gradient-to-b from-[#030509]/85 via-[#030509]/40 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            <BrandMark compact />

            {/* Desktop Navigation */}
            <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.startsWith("/#") && pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative text-[13px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 ${
                      isActive ? "text-white" : "text-[#C4CCD6]/80 hover:text-[#8FCBFF]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 right-0 h-[1.5px] bg-[#1769FF]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 rounded-sm border border-[#1769FF]/70 bg-[#1769FF]/15 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-all duration-300 hover:bg-[#1769FF] hover:shadow-[0_0_24px_rgba(23,105,255,0.55)]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#8FCBFF]" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-sm border border-[#C4CCD6]/20 bg-[#080D17]/90 text-white transition-colors hover:border-[#1769FF] hover:text-[#8FCBFF]"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dedicated Mobile Luxury Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#030509]/98 backdrop-blur-lg lg:hidden flex flex-col"
          >
            <div className="flex h-20 items-center justify-between px-4 border-b border-[#C4CCD6]/15">
              <BrandMark compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C4CCD6]/20 bg-[#101722] text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col justify-between gap-8">
              <nav aria-label="Mobile Navigation" className="flex flex-col">
                {NAV_LINKS.map((item, idx) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-[#C4CCD6]/10 text-lg font-display font-medium tracking-[0.12em] uppercase text-white hover:text-[#8FCBFF]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono-spec text-xs text-[#1769FF]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8994A5]" />
                  </Link>
                ))}
              </nav>

              <div className="space-y-4 rounded-sm border border-[#C4CCD6]/15 bg-[#080D17] p-5">
                <div className="flex items-start gap-3 text-xs text-[#C4CCD6]">
                  <MapPin className="h-4 w-4 text-[#8FCBFF] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{address}</p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-2">
                  <a
                    href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-center gap-2 rounded-sm border border-[#C4CCD6]/25 bg-[#101722] py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white"
                  >
                    <Phone className="h-4 w-4 text-[#8FCBFF]" />
                    <span>Call {primaryPhone}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-sm bg-[#1769FF] py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white shadow-[0_0_24px_rgba(23,105,255,0.45)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 pt-1 text-xs text-[#8994A5] hover:text-[#8FCBFF]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>{instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
