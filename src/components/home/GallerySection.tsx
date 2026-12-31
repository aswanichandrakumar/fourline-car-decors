"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Eye,
  Maximize2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { GalleryLightbox, type LightboxGalleryItem } from "@/components/GalleryLightbox";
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

interface GalleryCardModel extends LightboxGalleryItem {
  mobileAspectClass: string;
  sizesHint: string;
}

interface ShowcaseTemplate {
  id: number;
  category: string;
  categoryLabel: string;
  title: string;
  description: string;
  caption: string;
  image_url: string;
  mobileAspectClass: string;
  sizesHint: string;
}

/**
 * Curated Porsche 911 dark-studio exhibition order arranged so Band 1
 * (Feature 8x6 + Seat Covers 4x3 + Audio 4x3), Band 2 (Lighting 3x5 + Exterior 3x5 +
 * Accessories 6x5), and Band 3 (Complete Transformation 12x7 panoramic feature) align
 * cleanly across CSS Grid rows and columns with zero empty cells.
 */
const STUDIO_SHOWCASE_CATALOG: ShowcaseTemplate[] = [
  {
    id: -101,
    category: "Interior Customization",
    categoryLabel: "Ambient Cockpit Architecture",
    title: "Ambient Lighting & Black Leather Cockpit",
    description:
      "Refined obsidian cabin styling with recessed electric-blue console illumination and brushed metallic silver trim.",
    caption:
      "Studio style reference — request completed Coimbatore interior transformation photographs via WhatsApp.",
    image_url: "/images/gallery/interior-customization.webp",
    mobileAspectClass: "aspect-[16/10]",
    sizesHint: "(max-width: 768px) 100vw, (max-width: 1280px) 66vw, 820px",
  },
  {
    id: -102,
    category: "Seat Cover Installation",
    categoryLabel: "Custom Diamond Upholstery",
    title: "Diamond-Stitched Black Leather Upholstery",
    description:
      "Contour-tailored perforated black upholstery featuring sculpted bolsters and clean double seams.",
    caption:
      "Studio style reference — request real customer seat upholstery samples from our Coimbatore workshop.",
    image_url: "/images/gallery/seat-cover-installation.webp",
    mobileAspectClass: "aspect-[4/3]",
    sizesHint: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 410px",
  },
  {
    id: -103,
    category: "Audio System Installation",
    categoryLabel: "Acoustic Staging & Bass",
    title: "Custom Trunk Subwoofer & Audio Build",
    description:
      "Dedicated boot subwoofer enclosure, component speaker staging, and concealed amplifier wiring.",
    caption:
      "Studio style reference — confirm current JBL & car audio build options with our VOC Park showroom.",
    image_url: "/images/gallery/audio-system-installation.webp",
    mobileAspectClass: "aspect-[4/3]",
    sizesHint: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 410px",
  },
  {
    id: -104,
    category: "Lighting Upgrades",
    categoryLabel: "Optical LED Engineering",
    title: "Bi-LED Projector & Fog Optics",
    description:
      "Crisp ice-white headlamp projection and precision beam alignment tuned for nocturnal clarity.",
    caption:
      "Studio style reference — request completed Coimbatore projector and fog lamp installations via WhatsApp.",
    image_url: "/images/gallery/lighting-upgrades.webp",
    mobileAspectClass: "aspect-[4/5]",
    sizesHint: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 310px",
  },
  {
    id: -105,
    category: "Exterior Modifications",
    categoryLabel: "Stealth Aero Styling",
    title: "Satin & Gloss Black Aero Exterior",
    description:
      "Darkened front bumper aero styling, blackout accents, and flush exterior trim fitment.",
    caption:
      "Studio style reference — ask our showroom team for model-specific exterior styling examples.",
    image_url: "/images/gallery/exterior-modifications.webp",
    mobileAspectClass: "aspect-[4/5]",
    sizesHint: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 310px",
  },
  {
    id: -106,
    category: "Premium Accessories",
    categoryLabel: "Cockpit Hardware & Trim",
    title: "Performance Steering & Cabin Accessories",
    description:
      "Tactile cockpit upgrades, concealed dashcam wiring integration, and tailored interior hardware.",
    caption:
      "Studio style reference — enquire directly for compatible dashboard & interior accessories.",
    image_url: "/images/gallery/premium-accessories.webp",
    mobileAspectClass: "aspect-[16/10]",
    sizesHint: "(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 620px",
  },
  {
    id: -107,
    category: "Complete Car Transformation",
    categoryLabel: "Full Showroom Build Concept",
    title: "Complete Studio Interior & Exterior Upgrade",
    description:
      "Cohesive multi-stage transformation spanning seat covers, audio staging, LED optics, sun films, and stealth exterior styling.",
    caption:
      "Studio style reference — schedule a complete vehicle consultation at Nehru Stadium Building, Coimbatore.",
    image_url: "/images/gallery/complete-car-transformation.webp",
    mobileAspectClass: "aspect-[16/9]",
    sizesHint: "(max-width: 768px) 100vw, 1240px",
  },
];

const BEFORE_AFTER_SLOTS = [
  {
    key: "interior",
    tab: "Car Interior",
    title: "Original vs. Modified Car Interior",
    categoryHint: "Interior Customization",
    previewImage: "/images/gallery/interior-customization.webp",
    note: "Illustrative target cabin finish. Upload verified customer Before & After photos in Admin or request Coimbatore workshop pairs via WhatsApp.",
  },
  {
    key: "lighting",
    tab: "Lighting",
    title: "Original vs. Upgraded Lighting",
    categoryHint: "Lighting Upgrades",
    previewImage: "/images/gallery/lighting-upgrades.webp",
    note: "Illustrative Bi-LED optical finish. Upload verified customer Before & After beam photos in Admin or request workshop photos via WhatsApp.",
  },
  {
    key: "seat-covers",
    tab: "Seat Covers",
    title: "Original vs. Custom Seat Covers",
    categoryHint: "Seat Cover Installation",
    previewImage: "/images/gallery/seat-cover-installation.webp",
    note: "Illustrative diamond upholstery finish. Upload verified customer Before & After seat pairs in Admin or request real samples via WhatsApp.",
  },
] as const;

/**
 * Deterministic CSS Grid column/row placement classes (`md:` 2-col, `lg:`/`xl:` 12-col
 * with auto-rows) guaranteeing 0 orphan cells and balanced editorial proportions for any
 * item count >= 2.
 */
function getEditorialPlacementClass(idx: number, total: number): string {
  // Position inside the 7-card flagship rhythm
  if (total === 7) {
    switch (idx) {
      case 0:
        return "md:col-span-2 md:row-span-2 lg:col-span-8 lg:row-span-6";
      case 1:
        return "md:col-span-1 md:row-span-1 lg:col-span-4 lg:row-span-3";
      case 2:
        return "md:col-span-1 md:row-span-1 lg:col-span-4 lg:row-span-3";
      case 3:
        return "md:col-span-1 md:row-span-2 lg:col-span-3 lg:row-span-5";
      case 4:
        return "md:col-span-1 md:row-span-2 lg:col-span-3 lg:row-span-5";
      case 5:
        return "md:col-span-2 md:row-span-2 lg:col-span-6 lg:row-span-5";
      case 6:
        return "md:col-span-2 md:row-span-2 lg:col-span-12 lg:row-span-7";
    }
  }

  if (total === 2) {
    return idx === 0
      ? "md:col-span-1 md:row-span-2 lg:col-span-7 lg:row-span-6"
      : "md:col-span-1 md:row-span-2 lg:col-span-5 lg:row-span-6";
  }

  if (total === 3) {
    if (idx === 0) return "md:col-span-2 md:row-span-2 lg:col-span-8 lg:row-span-6";
    return "md:col-span-1 md:row-span-1 lg:col-span-4 lg:row-span-3";
  }

  if (total === 4) {
    if (idx === 0) return "md:col-span-2 md:row-span-2 lg:col-span-8 lg:row-span-6";
    if (idx === 1 || idx === 2) return "md:col-span-1 md:row-span-1 lg:col-span-4 lg:row-span-3";
    return "md:col-span-2 md:row-span-2 lg:col-span-12 lg:row-span-6";
  }

  if (total === 5) {
    if (idx === 0) return "md:col-span-2 md:row-span-2 lg:col-span-8 lg:row-span-6";
    if (idx === 1 || idx === 2) return "md:col-span-1 md:row-span-1 lg:col-span-4 lg:row-span-3";
    return "md:col-span-1 md:row-span-2 lg:col-span-6 lg:row-span-5";
  }

  if (total === 6) {
    if (idx === 0) return "md:col-span-2 md:row-span-2 lg:col-span-8 lg:row-span-6";
    if (idx === 1 || idx === 2) return "md:col-span-1 md:row-span-1 lg:col-span-4 lg:row-span-3";
    if (idx === 3 || idx === 4) return "md:col-span-1 md:row-span-2 lg:col-span-3 lg:row-span-5";
    return "md:col-span-2 md:row-span-2 lg:col-span-6 lg:row-span-5";
  }

  // Dynamic >= 8 items: preserve leading asymmetric 7-card pattern, then close extra items cleanly in balanced 6/12 spans
  if (idx < 6) {
    return getEditorialPlacementClass(idx, 6);
  }
  const remIdx = idx - 6;
  const remTotal = total - 6;
  if (remTotal % 2 === 1 && remIdx === remTotal - 1) {
    return "md:col-span-2 md:row-span-2 lg:col-span-12 lg:row-span-6";
  }
  return "md:col-span-1 md:row-span-2 lg:col-span-6 lg:row-span-5";
}

function buildCardFromUploaded(item: GalleryItem): GalleryCardModel {
  return {
    ...item,
    image_url: item.is_before_after ? item.after_image_url || item.image_url : item.image_url,
    isInspiration: false,
    categoryLabel: item.vehicle_model || "Verified Showroom Installation",
    mobileAspectClass: item.is_featured ? "aspect-[16/10]" : "aspect-[4/3]",
    sizesHint: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 620px",
  };
}

function buildCardFromTemplate(tpl: ShowcaseTemplate): GalleryCardModel {
  return {
    id: tpl.id,
    title: tpl.title,
    category: tpl.category,
    vehicle_model: "",
    caption: tpl.caption,
    description: tpl.description,
    image_url: tpl.image_url,
    before_image_url: "",
    after_image_url: "",
    is_before_after: false,
    is_featured: tpl.id === -101 || tpl.id === -107,
    is_published: true,
    sort_order: 99,
    created_at: "",
    isInspiration: true,
    categoryLabel: tpl.categoryLabel,
    mobileAspectClass: tpl.mobileAspectClass,
    sizesHint: tpl.sizesHint,
  };
}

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

  // Prioritize verified admin-uploaded items while guaranteeing every category holds a tailored studio photo
  const exhibitionCards = useMemo<GalleryCardModel[]>(() => {
    const uploadedBuildItems = items.filter(
      (item) => !item.is_before_after || Boolean(item.after_image_url || item.image_url)
    );
    const uploadedByCategory = new Map<string, GalleryCardModel[]>();
    for (const item of uploadedBuildItems) {
      const key = item.category.toLowerCase();
      const bucket = uploadedByCategory.get(key) ?? [];
      bucket.push(buildCardFromUploaded(item));
      uploadedByCategory.set(key, bucket);
    }

    const orderedCards: GalleryCardModel[] = [];
    const seenCategories = new Set<string>();

    // Walk canonical 7 exhibition categories in balanced editorial order
    for (const tpl of STUDIO_SHOWCASE_CATALOG) {
      const key = tpl.category.toLowerCase();
      seenCategories.add(key);
      const uploadedForCat = uploadedByCategory.get(key);
      if (uploadedForCat && uploadedForCat.length > 0) {
        orderedCards.push(...uploadedForCat);
      } else {
        orderedCards.push(buildCardFromTemplate(tpl));
      }
    }

    // Append any extra categories created dynamically in Admin
    galleryCategories.forEach((cat, i) => {
      const key = cat.name.toLowerCase();
      if (seenCategories.has(key)) return;
      seenCategories.add(key);
      const uploadedForCat = uploadedByCategory.get(key);
      if (uploadedForCat && uploadedForCat.length > 0) {
        orderedCards.push(...uploadedForCat);
      } else {
        orderedCards.push(
          buildCardFromTemplate({
            id: -300 - i,
            category: cat.name,
            categoryLabel: "Studio Reference Preview",
            title: `${cat.name} Showcase`,
            description:
              "Bespoke vehicle customization crafted at our Coimbatore workshop. Replace with verified build photos in Admin.",
            caption:
              "Studio style reference — enquire directly on WhatsApp for vehicle-specific build examples.",
            image_url: "/images/gallery/complete-car-transformation.webp",
            mobileAspectClass: "aspect-[4/3]",
            sizesHint: "(max-width: 768px) 100vw, 600px",
          })
        );
      }
    });

    // Append any orphaned uploaded items whose category string wasn't listed
    for (const [key, list] of uploadedByCategory.entries()) {
      if (!seenCategories.has(key)) {
        orderedCards.push(...list);
      }
    }

    const filtered =
      activeCategory === "All"
        ? orderedCards
        : orderedCards.filter((card) => card.category === activeCategory);

    if (compactMode && activeCategory === "All") {
      return filtered.slice(0, 12);
    }
    return filtered;
  }, [items, galleryCategories, activeCategory, compactMode]);

  const singleSpotlightCard = exhibitionCards.length === 1 ? exhibitionCards[0] : null;
  const gridCards = exhibitionCards.length > 1 ? exhibitionCards : [];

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

  function openLightboxForCard(card: GalleryCardModel) {
    const idx = exhibitionCards.findIndex((c) => c.id === card.id);
    if (idx !== -1) setLightboxIndex(idx);
  }

  return (
    <section
      id="gallery"
      className="relative bg-[#080D17] py-20 sm:py-28 border-t border-[#C4CCD6]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* PART 1: Asymmetric Editorial CSS Grid Masonry Exhibition */}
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
                  Asymmetric dark-studio photography exhibition blending calibrated style
                  references with customer vehicles crafted at our Coimbatore workshop.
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

          <div className="space-y-8">
            {/* Single-Category Filtered Spotlight Card */}
            {singleSpotlightCard && (
              <article className="group studio-card rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-[#C4CCD6]/18 transition-all duration-300 hover:border-[#1769FF]/70 hover:shadow-[0_24px_60px_-20px_rgba(23,105,255,0.34)]">
                <button
                  type="button"
                  onClick={() => openLightboxForCard(singleSpotlightCard)}
                  aria-label={`Inspect ${singleSpotlightCard.title}`}
                  className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#030509] text-left cursor-pointer"
                >
                  <Image
                    src={singleSpotlightCard.image_url}
                    alt={singleSpotlightCard.caption || singleSpotlightCard.title}
                    fill
                    loading="lazy"
                    unoptimized={singleSpotlightCard.image_url.startsWith("/api/media/")}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509]/90 via-[#030509]/20 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-[#1769FF]/0 transition-colors duration-300 group-hover:bg-[#1769FF]/12" />

                  <span className="absolute top-3.5 left-3.5 rounded-sm bg-[#030509]/90 border border-[#C4CCD6]/25 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[#8FCBFF]">
                    {singleSpotlightCard.category}
                  </span>

                  <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-sm bg-[#030509]/90 border border-[#C4CCD6]/25 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.14em] uppercase text-[#C4CCD6]">
                    <span>
                      {singleSpotlightCard.isInspiration ? "Studio Reference" : "Verified Build"}
                    </span>
                    <Maximize2 className="h-3 w-3 text-[#8FCBFF]" />
                  </span>
                </button>

                <div className="lg:col-span-5 p-6 sm:p-8 bg-[#050912] flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#C4CCD6]/12">
                  <div className="space-y-3">
                    <span className="block font-mono-spec text-[10px] tracking-[0.22em] uppercase text-[#8FCBFF]">
                      {singleSpotlightCard.categoryLabel}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#8FCBFF] transition-colors">
                      {singleSpotlightCard.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C4CCD6]/85">
                      {singleSpotlightCard.description || singleSpotlightCard.caption}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#C4CCD6]/12 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openLightboxForCard(singleSpotlightCard)}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#1769FF] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-all hover:bg-[#1769FF]/90 hover:shadow-[0_0_24px_rgba(23,105,255,0.5)]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Project</span>
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        `Hello 4 LINE CAR DECORS, could you share real ${singleSpotlightCard.category} photos and installation pricing for my car?`,
                        whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono-spec uppercase tracking-wider text-[#C4CCD6] hover:text-[#8FCBFF]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#8FCBFF]" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            )}

            {/* Editorial Asymmetric Full-Bleed CSS Grid (Single Col Mobile -> 2-Col Tablet -> 12-Col Masonry Desktop) */}
            {gridCards.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 md:auto-rows-[205px] lg:auto-rows-[62px] xl:auto-rows-[76px] gap-4 grid-flow-dense">
                {gridCards.map((card, idx) => {
                  const placementClass = getEditorialPlacementClass(idx, gridCards.length);
                  const isLargeFeature = idx === 0 || (gridCards.length === 7 && idx === 6);
                  const isMediumStacked = gridCards.length >= 3 && (idx === 1 || idx === 2);

                  return (
                    <article
                      key={card.id}
                      className={`group relative overflow-hidden rounded-sm border border-[#C4CCD6]/18 bg-[#030509] transition-all duration-300 hover:border-[#1769FF]/80 hover:shadow-[0_24px_60px_-20px_rgba(23,105,255,0.38)] ${card.mobileAspectClass} md:aspect-auto md:h-full ${placementClass}`}
                    >
                      {/* Full-bleed edge-to-edge studio photograph */}
                      <Image
                        src={card.image_url}
                        alt={card.caption || card.title}
                        fill
                        loading="lazy"
                        unoptimized={card.image_url.startsWith("/api/media/")}
                        sizes={card.sizesHint}
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Subtle blue studio tint on hover & bottom editorial legibility scrim */}
                      <div className="pointer-events-none absolute inset-0 bg-[#1769FF]/0 transition-colors duration-300 group-hover:bg-[#1769FF]/12" />
                      <div
                        className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030509] via-[#030509]/80 to-transparent ${
                          isMediumStacked ? "h-4/5 sm:h-3/4" : "h-3/4 sm:h-2/3"
                        }`}
                      />

                      {/* Accessible primary click target for full-screen lightbox */}
                      <button
                        type="button"
                        onClick={() => openLightboxForCard(card)}
                        aria-label={`View Project: ${card.title}`}
                        className="absolute inset-0 z-10 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1769FF]"
                      />

                      {/* Top Badges */}
                      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                        <span className="rounded-sm bg-[#030509]/90 border border-[#C4CCD6]/25 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[#8FCBFF]">
                          {card.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#030509]/90 border border-[#C4CCD6]/25 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.14em] uppercase text-[#C4CCD6] transition-colors group-hover:border-[#1769FF]/60">
                          <span className={isMediumStacked ? "hidden xl:inline" : ""}>
                            {card.isInspiration ? "Studio Reference" : "Verified Build"}
                          </span>
                          <Maximize2 className="h-3 w-3 text-[#8FCBFF]" />
                        </span>
                      </div>

                      {/* Bottom Editorial Overlay Caption + View Project CTA */}
                      <div
                        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 ${
                          isLargeFeature ? "p-5 sm:p-7" : isMediumStacked ? "p-4 sm:p-5" : "p-4 sm:p-6"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                          <div className="space-y-1 min-w-0 max-w-xl">
                            <span className="block font-mono-spec text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#8FCBFF] truncate">
                              {card.categoryLabel}
                            </span>
                            <h3
                              className={`font-display font-semibold text-white group-hover:text-[#8FCBFF] transition-colors leading-snug ${
                                isLargeFeature
                                  ? "text-xl sm:text-2xl lg:text-3xl"
                                  : isMediumStacked
                                  ? "text-base sm:text-lg line-clamp-1"
                                  : "text-lg sm:text-xl line-clamp-2"
                              }`}
                            >
                              {card.title}
                            </h3>
                            <p
                              className={`text-xs text-[#C4CCD6]/85 leading-relaxed ${
                                isMediumStacked ? "hidden" : "line-clamp-2"
                              }`}
                            >
                              {card.description || card.caption}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => openLightboxForCard(card)}
                            className="pointer-events-auto relative z-20 inline-flex shrink-0 self-start sm:self-end items-center gap-1.5 rounded-sm border border-[#1769FF]/75 bg-[#030509]/85 backdrop-blur-sm px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-all group-hover:bg-[#1769FF] group-hover:shadow-[0_0_24px_rgba(23,105,255,0.5)]"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#8FCBFF] group-hover:text-white" />
                            <span>View Project</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {beforeAfterItems.map((pair) => (
                <article
                  key={pair.id}
                  className="studio-card h-full rounded-sm p-4 sm:p-5 flex flex-col justify-between gap-4 border border-[#C4CCD6]/18"
                >
                  <BeforeAfterSlider
                    beforeUrl={pair.before_image_url}
                    afterUrl={pair.after_image_url}
                    title={pair.title}
                  />
                  <div className="space-y-1">
                    <p className="font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#8FCBFF]">
                      {pair.category}
                      {pair.vehicle_model ? ` • ${pair.vehicle_model}` : ""}
                    </p>
                    <h4 className="font-display text-lg font-semibold text-white">
                      {pair.title}
                    </h4>
                    {(pair.caption || pair.description) && (
                      <p className="text-xs text-[#8994A5]">
                        {pair.caption || pair.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            (() => {
              const filteredBaSlots = BEFORE_AFTER_SLOTS.filter(
                (slot) => baFilter === "all" || slot.key === baFilter
              );
              const isSingleSlot = filteredBaSlots.length === 1;
              return (
                <div
                  className={
                    isSingleSlot
                      ? "grid grid-cols-1 gap-6"
                      : "grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
                  }
                >
                  {filteredBaSlots.map((slot) => (
                    <article
                      key={slot.key}
                      className={`group studio-card h-full rounded-sm overflow-hidden border border-[#C4CCD6]/18 transition-all duration-300 hover:border-[#1769FF]/60 ${
                        isSingleSlot
                          ? "grid grid-cols-1 lg:grid-cols-12"
                          : "flex flex-col"
                      }`}
                    >
                      <div
                        className={`relative w-full shrink-0 overflow-hidden bg-[#030509] ${
                          isSingleSlot
                            ? "lg:col-span-7 aspect-[16/10] border-b lg:border-b-0 lg:border-r border-[#C4CCD6]/15"
                            : "aspect-[16/10] border-b border-[#C4CCD6]/15"
                        }`}
                      >
                        <Image
                          src={slot.previewImage}
                          alt={`${slot.title} style preview`}
                          fill
                          loading="lazy"
                          sizes={isSingleSlot ? "(max-width: 1024px) 100vw, 720px" : "(max-width: 768px) 100vw, 33vw"}
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509]/90 via-[#030509]/25 to-transparent" />
                        <span className="absolute top-3 left-3 rounded-sm border border-[#C4CCD6]/25 bg-[#030509]/90 px-2.5 py-1 font-mono-spec text-[9px] tracking-[0.16em] uppercase text-[#8FCBFF]">
                          {slot.categoryHint}
                        </span>
                        <span className="absolute top-3 right-3 rounded-sm border border-[#1769FF]/45 bg-[#030509]/90 px-2.5 py-1 font-mono-spec text-[9px] tracking-[0.14em] uppercase text-[#C4CCD6]">
                          Style Preview
                        </span>
                      </div>

                      <div
                        className={`flex flex-1 flex-col justify-between p-5 sm:p-6 gap-4 bg-[#050912] ${
                          isSingleSlot ? "lg:col-span-5" : ""
                        }`}
                      >
                        <div className="space-y-2">
                          <span className="block font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#8FCBFF]">
                            Transformation Reference
                          </span>
                          <h4 className="font-display text-lg sm:text-xl font-medium text-white">
                            {slot.title}
                          </h4>
                          <p className="text-xs sm:text-sm leading-relaxed text-[#8994A5]">
                            {slot.note}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-[#C4CCD6]/10 flex items-center justify-between text-[11px] mt-auto">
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
                    </article>
                  ))}
                </div>
              );
            })()
          )}
        </div>
      </div>

      <GalleryLightbox
        items={exhibitionCards}
        activeIndex={lightboxIndex}
        whatsappNumber={whatsappNumber}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}
