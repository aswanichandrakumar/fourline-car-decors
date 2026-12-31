"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Maximize2,
  MessageCircle,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { InstagramIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import type {
  GalleryCategoryItem,
  GalleryItem,
  InstagramIntegrationPayload,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface GallerySectionProps {
  items: GalleryItem[];
  galleryCategories: GalleryCategoryItem[];
  instagram: InstagramIntegrationPayload;
  whatsappNumber: string;
  compactMode?: boolean;
}

const BEFORE_AFTER_SLOTS = [
  {
    key: "interior",
    tab: "Car Interior",
    title: "Original vs. Modified Car Interior",
    beforeLabel: "Original Factory Cabin",
    afterLabel: "Modified Showroom Finish",
    categoryHint: "Interior Customization",
    note: "Awaiting verified before-and-after interior photographs from 4 LINE CAR DECORS.",
  },
  {
    key: "lighting",
    tab: "Lighting",
    title: "Original vs. Upgraded Lighting",
    beforeLabel: "Factory Halogen / Stock Output",
    afterLabel: "Upgraded LED / Fog Illumination",
    categoryHint: "Lighting Upgrades",
    note: "Awaiting verified before-and-after lighting beam photographs from 4 LINE CAR DECORS.",
  },
  {
    key: "seat-covers",
    tab: "Seat Covers",
    title: "Original vs. Custom Seat Covers",
    beforeLabel: "Original Factory Upholstery",
    afterLabel: "Custom Tailored Seat Fitment",
    categoryHint: "Seat Cover Installation",
    note: "Awaiting verified before-and-after upholstery photographs from 4 LINE CAR DECORS.",
  },
] as const;

const ASPECT_CLASSES = [
  "lg:col-span-7 aspect-[16/10]",
  "lg:col-span-5 aspect-[4/5]",
  "lg:col-span-4 aspect-[4/5]",
  "lg:col-span-4 aspect-[4/3]",
  "lg:col-span-4 aspect-[4/5]",
  "lg:col-span-6 aspect-[16/10]",
  "lg:col-span-6 aspect-[16/10]",
];

export function GallerySection({
  items,
  galleryCategories,
  instagram,
  whatsappNumber,
  compactMode = true,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [baFilter, setBaFilter] = useState<"all" | "interior" | "lighting" | "seat-covers">("all");

  const categoryTabs = useMemo(() => {
    const names = galleryCategories.map((c) => c.name);
    for (const item of items) {
      if (item.category && !names.includes(item.category)) {
        names.push(item.category);
      }
    }
    return ["All", ...names];
  }, [galleryCategories, items]);

  const standardAndFeaturedItems = useMemo(() => {
    const base =
      activeCategory === "All"
        ? items
        : items.filter((item) => item.category === activeCategory);
    return compactMode ? base.slice(0, 7) : base;
  }, [items, activeCategory, compactMode]);

  const beforeAfterItems = useMemo(() => {
    const pairs = items.filter(
      (i) => i.is_before_after && i.before_image_url && i.after_image_url
    );
    if (baFilter === "all") return pairs;
    if (baFilter === "interior") {
      return pairs.filter((p) => p.category.toLowerCase().includes("interior"));
    }
    if (baFilter === "lighting") {
      return pairs.filter((p) => p.category.toLowerCase().includes("lighting"));
    }
    return pairs.filter((p) => p.category.toLowerCase().includes("seat"));
  }, [items, baFilter]);

  const exhibitionPlaceholders = useMemo(() => {
    const sourceCats =
      activeCategory === "All"
        ? galleryCategories.slice(0, 5)
        : galleryCategories.filter((c) => c.name === activeCategory);
    return sourceCats.length > 0 ? sourceCats : galleryCategories.slice(0, 3);
  }, [galleryCategories, activeCategory]);

  return (
    <section
      id="gallery"
      className="relative bg-[#080D17] py-20 sm:py-28 border-t border-[#C4CCD6]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* PART 1: Editorial Asymmetric Masonry Gallery */}
        <div>
          <Reveal immediate={!compactMode}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-10 bg-[#1769FF]" />
                  <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                    Automotive Exhibition • Verified Builds
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] text-white uppercase">
                  Our Work &amp; Gallery
                </h2>
                <p className="text-sm sm:text-base text-[#8994A5]">
                  Cinematic showcase of completed vehicle upgrades photographed at our
                  Coimbatore showroom. Never stock images presented as customer builds.
                </p>
              </div>

              {compactMode && (
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 self-start md:self-auto rounded-sm border border-[#C4CCD6]/25 bg-[#030509] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-white hover:border-[#1769FF] transition-colors"
                >
                  <span>Open Full Exhibition</span>
                  <ArrowUpRight className="h-4 w-4 text-[#8FCBFF]" />
                </Link>
              )}
            </div>
          </Reveal>

          {/* Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-6 mb-8 border-b border-[#C4CCD6]/12 max-w-full min-w-0">
            {categoryTabs.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-sm px-3.5 py-2 font-mono-spec text-[11px] tracking-[0.14em] uppercase border transition-colors ${
                  activeCategory === cat
                    ? "bg-[#1769FF] border-[#1769FF] text-white"
                    : "bg-[#030509] border-[#C4CCD6]/18 text-[#C4CCD6] hover:border-[#8FCBFF]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {standardAndFeaturedItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
              {standardAndFeaturedItems.map((item, idx) => {
                const layoutCls =
                  item.is_featured || idx === 0
                    ? "lg:col-span-7"
                    : idx === 1
                    ? "lg:col-span-5"
                    : "lg:col-span-4";
                const aspectCls =
                  item.is_featured || idx === 0
                    ? "aspect-[16/10]"
                    : idx % 3 === 1
                    ? "aspect-[4/5]"
                    : "aspect-[4/3]";

                return (
                  <article
                    key={item.id}
                    className={`group studio-card rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#1769FF]/55 ${layoutCls}`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className={`relative block w-full overflow-hidden bg-[#030509] text-left cursor-pointer ${aspectCls}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.is_before_after ? item.after_image_url : item.image_url}
                        alt={item.caption || item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509]/90 via-[#030509]/20 to-transparent" />
                      <div className="pointer-events-none absolute inset-0 bg-[#1769FF]/0 transition-colors duration-300 group-hover:bg-[#1769FF]/12" />

                      <span className="absolute top-3.5 left-3.5 rounded-sm bg-[#030509]/85 border border-[#C4CCD6]/25 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[#8FCBFF]">
                        {item.category}
                      </span>

                      <span className="absolute top-3.5 right-3.5 rounded-sm bg-[#030509]/85 border border-[#C4CCD6]/25 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-3.5 w-3.5 text-[#8FCBFF]" />
                      </span>

                      <div className="absolute bottom-4 left-4 right-4 space-y-1">
                        {item.vehicle_model && (
                          <p className="font-mono-spec text-[10px] tracking-[0.2em] uppercase text-[#8FCBFF]">
                            {item.vehicle_model}
                          </p>
                        )}
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                          {item.title}
                        </h3>
                        {(item.caption || item.description) && (
                          <p className="text-xs text-[#C4CCD6]/85 line-clamp-2">
                            {item.caption || item.description}
                          </p>
                        )}
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Editorial Placeholder Grid consistent with Brand Aesthetic + Instagram Feed */
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
                {exhibitionPlaceholders.map((cat, idx) => {
                  const slotCls = ASPECT_CLASSES[idx % ASPECT_CLASSES.length];
                  return (
                    <div
                      key={cat.slug}
                      className={`relative overflow-hidden rounded-sm border border-[#C4CCD6]/15 bg-gradient-to-br from-[#0B1322] via-[#050912] to-[#030509] p-6 flex flex-col justify-between ${slotCls}`}
                    >
                      {/* Subtle Studio LED Light Lines matching Porsche studio aesthetic */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8FCBFF]/50 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[#1769FF]/15 blur-3xl"
                      />

                      <div className="relative flex items-center justify-between gap-2">
                        <span className="rounded-sm border border-[#1769FF]/40 bg-[#030509]/85 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#8FCBFF]">
                          {cat.name}
                        </span>
                        <span className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[#8994A5]">
                          Admin Slot
                        </span>
                      </div>

                      <div className="relative space-y-2 max-w-md my-auto py-4">
                        <Camera className="h-6 w-6 text-[#1769FF]/80" />
                        <h3 className="font-display text-xl font-medium text-white">
                          {cat.name} Showcase
                        </h3>
                        <p className="text-xs leading-relaxed text-[#8994A5]">
                          Awaiting verified customer build photographs from 4 LINE CAR DECORS.
                          Upload authentic studio photos in the Admin Console.
                        </p>
                      </div>

                      <div className="relative flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#C4CCD6]/10">
                        <a
                          href={buildWhatsAppUrl(
                            `Hello 4 LINE CAR DECORS, could you share recent ${cat.name} photos from your workshop?`,
                            whatsappNumber
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8FCBFF] hover:text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Request Build Photos</span>
                        </a>
                        <Link
                          href="/admin"
                          className="text-[11px] font-mono-spec uppercase tracking-wider text-[#8994A5] hover:text-white"
                        >
                          Replace in Admin →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Instagram Integration Bar */}
              <div className="studio-card rounded-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5 font-mono-spec text-[11px] tracking-[0.2em] uppercase text-[#8FCBFF]">
                    <InstagramIcon className="h-4 w-4" />
                    <span>{instagram.handle}</span>
                    <span className="text-[#8994A5]">•</span>
                    <span className="text-[#8994A5]">
                      {instagram.connected ? "Live Feed Active" : "Direct Profile Link"}
                    </span>
                  </div>
                  <p className="text-sm text-[#C4CCD6]/85">{instagram.statusNote}</p>
                </div>

                {instagram.connected && instagram.media.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 shrink-0">
                    {instagram.media.slice(0, 6).map((post) => (
                      <a
                        key={post.id}
                        href={post.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-16 w-16 overflow-hidden rounded-sm border border-[#C4CCD6]/20 bg-[#030509] block group"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.thumbnailUrl || post.mediaUrl}
                          alt={post.caption || "4 LINE CAR DECORS Instagram"}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3 shrink-0">
                    <a
                      href={instagram.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#1769FF] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#1769FF]/90"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      <span>Follow {instagram.handle}</span>
                    </a>
                    <Link
                      href="/admin"
                      className="inline-flex items-center gap-2 rounded-sm border border-[#C4CCD6]/25 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:border-[#8FCBFF]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#8FCBFF]" />
                      <span>Admin Photo Upload</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* PART 2: Interactive Before & After Transformation Section */}
        <div
          id="before-after"
          className="border-t border-[#C4CCD6]/15 pt-16 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#1769FF]" />
                <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                  Interactive Transformation Comparison
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.02em] text-white uppercase">
                Before &amp; After Studio
              </h3>
              <p className="text-sm text-[#8994A5]">
                Slide to compare factory condition against verified custom installation across
                interior, lighting, and upholstery work. Only business-supplied comparison pairs
                are published here.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full min-w-0">
              {[
                { id: "all", label: "All Transformations" },
                { id: "interior", label: "Car Interior" },
                { id: "lighting", label: "Lighting" },
                { id: "seat-covers", label: "Seat Covers" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBaFilter(tab.id as typeof baFilter)}
                  className={`shrink-0 rounded-sm px-3.5 py-2 font-mono-spec text-[11px] tracking-[0.12em] uppercase border transition-colors ${
                    baFilter === tab.id
                      ? "bg-[#1769FF] border-[#1769FF] text-white"
                      : "bg-[#030509] border-[#C4CCD6]/18 text-[#C4CCD6] hover:border-[#8FCBFF]/50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {beforeAfterItems.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {beforeAfterItems.map((pair) => (
                <article key={pair.id} className="studio-card rounded-sm p-4 sm:p-5 space-y-4">
                  <BeforeAfterSlider
                    beforeUrl={pair.before_image_url}
                    afterUrl={pair.after_image_url}
                    title={pair.title}
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#8FCBFF]">
                        {pair.category}
                        {pair.vehicle_model ? ` • ${pair.vehicle_model}` : ""}
                      </p>
                      <h4 className="font-display text-lg font-semibold text-white mt-1">
                        {pair.title}
                      </h4>
                      {(pair.caption || pair.description) && (
                        <p className="text-xs text-[#8994A5] mt-1">
                          {pair.caption || pair.description}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BEFORE_AFTER_SLOTS.filter(
                (slot) => baFilter === "all" || slot.key === baFilter
              ).map((slot) => (
                <div
                  key={slot.key}
                  className="studio-card rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  {/* Brand-matched interactive comparison split preview placeholder */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#C4CCD6]/15 bg-[#030509] flex">
                    <div className="w-1/2 h-full bg-[#060911] border-r border-[#8FCBFF]/40 p-4 flex flex-col justify-between">
                      <span className="self-start rounded-sm border border-[#C4CCD6]/25 bg-[#030509] px-2 py-0.5 font-mono-spec text-[9px] tracking-[0.16em] uppercase text-[#C4CCD6]">
                        Before
                      </span>
                      <p className="text-[11px] text-[#8994A5] leading-snug">
                        {slot.beforeLabel}
                      </p>
                    </div>
                    <div className="w-1/2 h-full bg-gradient-to-br from-[#0A162B] to-[#040812] p-4 flex flex-col justify-between items-end text-right">
                      <span className="rounded-sm bg-[#1769FF]/90 px-2 py-0.5 font-mono-spec text-[9px] tracking-[0.16em] uppercase text-white">
                        After
                      </span>
                      <p className="text-[11px] text-[#C4CCD6] leading-snug">
                        {slot.afterLabel}
                      </p>
                    </div>
                    <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#8FCBFF] bg-[#030509] text-[#8FCBFF] shadow-[0_0_20px_rgba(23,105,255,0.65)]">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <span className="font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#8FCBFF]">
                      {slot.categoryHint}
                    </span>
                    <h4 className="font-display text-lg font-medium text-white">
                      {slot.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#8994A5]">{slot.note}</p>
                    <div className="pt-2 flex items-center justify-between text-[11px]">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello 4 LINE CAR DECORS, please share real before & after photos of your ${slot.categoryHint} work.`,
                          whatsappNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold uppercase tracking-wider text-[#8FCBFF] hover:text-white"
                      >
                        Request Real Photos
                      </a>
                      <Link
                        href="/admin"
                        className="font-mono-spec uppercase text-[#8994A5] hover:text-white"
                      >
                        Upload Pair →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <GalleryLightbox
        items={standardAndFeaturedItems}
        activeIndex={lightboxIndex}
        whatsappNumber={whatsappNumber}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}
