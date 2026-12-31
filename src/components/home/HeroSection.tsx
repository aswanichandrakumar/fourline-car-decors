"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

interface HeroSectionProps {
  settings: SiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] w-full max-w-full overflow-hidden bg-[#030509] flex flex-col justify-end md:justify-center pt-24 pb-24 md:pb-16"
    >
      {/* Full-bleed Studio Porsche 911 Photograph with subtle parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={settings.hero_image_url || "/images/hero-porsche-911.jpg"}
          alt="Glossy black Porsche 911 in dark electric-blue studio showroom"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[68%_38%] md:object-center"
        />
      </motion.div>

      {/* Directional obsidian studio vignette: keeps Porsche vivid on right/top while guaranteeing text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509] via-[#030509]/70 to-[#030509]/35 md:bg-gradient-to-r md:from-[#030509] md:via-[#030509]/75 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509] via-transparent to-[#030509]/50"
      />

      {/* Electric Blue Studio Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/4 h-72 w-96 rounded-full bg-[#1769FF]/18 blur-[130px]"
      />

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 min-w-0">
        <div className="max-w-2xl space-y-5 sm:space-y-6 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="inline-flex items-center gap-3 rounded-sm border border-[#C4CCD6]/20 bg-[#080D17]/80 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1769FF] shadow-[0_0_10px_#1769FF]" />
            <span className="font-mono-spec text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#C4CCD6]">
              VOC PARK • COIMBATORE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[34px] sm:text-6xl lg:text-7xl font-semibold tracking-[0.03em] leading-[1.04] text-white uppercase break-words"
          >
            {settings.hero_headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display text-lg sm:text-2xl font-light tracking-[0.02em] text-[#8FCBFF]"
          >
            {settings.hero_subheadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-sm sm:text-base leading-relaxed text-[#C4CCD6]/85 max-w-xl"
          >
            {settings.hero_description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
          >
            <Link
              href="#services"
              className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#1769FF] px-7 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-white transition-all duration-300 hover:bg-[#1769FF]/90 hover:shadow-[0_0_32px_rgba(23,105,255,0.65)]"
            >
              <span>EXPLORE OUR SERVICES</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C4CCD6]/35 bg-[#080D17]/75 px-7 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-white backdrop-blur-sm transition-all duration-300 hover:border-[#8FCBFF] hover:bg-[#101722]"
            >
              <span>GET A QUOTE</span>
            </Link>
          </motion.div>

          {/* Verified Showroom Trust Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-[#C4CCD6]/15 text-xs text-[#8994A5]"
          >
            <div className="inline-flex items-center gap-2 text-[#C4CCD6]">
              <Star className="h-3.5 w-3.5 fill-[#8FCBFF] text-[#8FCBFF]" />
              <span className="font-mono-spec">
                {settings.google_rating_baseline.toFixed(1)} / 5
              </span>
              <span className="text-[#8994A5]">
                ({settings.google_review_count_baseline} Google Reviews)
              </span>
            </div>
            <span className="hidden sm:inline text-[#C4CCD6]/25">|</span>
            <span className="font-mono-spec text-[11px] tracking-wider text-[#C4CCD6]/80">
              {settings.tagline}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Cue (desktop & tablet) */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#8994A5] hover:text-[#8FCBFF] transition-colors"
      >
        <span className="font-mono-spec text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-[#8FCBFF]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
