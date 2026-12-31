"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Layers, MessageCircle, Search, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { CategoryItem, ProductItem } from "@/lib/types";
import {
  buildCategoryEnquiryMessage,
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

interface ProductsSectionProps {
  categories: CategoryItem[];
  products: ProductItem[];
  whatsappNumber: string;
  compactMode?: boolean;
}

export function ProductsSection({
  categories,
  products,
  whatsappNumber,
  compactMode = true,
}: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [previewCategory, setPreviewCategory] = useState<CategoryItem | null>(null);

  useEffect(() => {
    if (!previewCategory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCategory(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewCategory]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = activeCategory === "all" || p.category_slug === activeCategory;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        p.category_name.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, activeCategory, query]);

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.filter((c) => {
      const catOk = activeCategory === "all" || c.slug === activeCategory;
      const qOk =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [categories, activeCategory, query]);

  return (
    <section
      id="products"
      className="relative bg-[#080D17] py-20 sm:py-28 border-t border-[#C4CCD6]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#1769FF]" />
                <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                  Showroom Catalogue
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] text-white uppercase">
                Products &amp; Upgrades
              </h2>
              <p className="text-sm sm:text-base text-[#8994A5]">
                Explore verified automotive accessory categories with studio previews. Exact
                models, vehicle compatibility, and pricing are confirmed directly with our desk.
              </p>
            </div>

            {compactMode && (
              <Link
                href="/products"
                className="inline-flex items-center gap-2 self-start md:self-auto rounded-sm border border-[#C4CCD6]/25 bg-[#030509] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-white hover:border-[#1769FF] transition-colors"
              >
                <span>Open Full Catalogue</span>
                <ArrowUpRight className="h-4 w-4 text-[#8FCBFF]" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#C4CCD6]/12 min-w-0">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full min-w-0">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-sm px-3.5 py-2 font-mono-spec text-[11px] tracking-[0.14em] uppercase border transition-colors ${
                activeCategory === "all"
                  ? "bg-[#1769FF] border-[#1769FF] text-white"
                  : "bg-[#030509] border-[#C4CCD6]/18 text-[#C4CCD6] hover:border-[#8FCBFF]/50"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`shrink-0 rounded-sm px-3.5 py-2 font-mono-spec text-[11px] tracking-[0.14em] uppercase border transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-[#1769FF] border-[#1769FF] text-white"
                    : "bg-[#030509] border-[#C4CCD6]/18 text-[#C4CCD6] hover:border-[#8FCBFF]/50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8994A5]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or categories..."
              aria-label="Search product catalogue"
              className="w-full rounded-sm border border-[#C4CCD6]/20 bg-[#030509] pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#8994A5]/70 focus:border-[#1769FF] focus:outline-none"
            />
          </div>
        </div>

        {/* Published Database Products (Rendered whenever owner adds verified SKUs) */}
        {filteredProducts.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {filteredProducts.map((product, idx) => {
              const waHref = buildWhatsAppUrl(
                buildProductEnquiryMessage(product.name, product.brand),
                whatsappNumber
              );
              const isFeature = idx === 0 && filteredProducts.length > 2;
              return (
                <article
                  key={product.id}
                  className={`group studio-card rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#1769FF]/50 hover:shadow-[0_24px_60px_-20px_rgba(23,105,255,0.32)] ${
                    isFeature
                      ? "lg:col-span-6 flex flex-col sm:flex-row"
                      : "lg:col-span-3 flex flex-col justify-between"
                  }`}
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className={`block relative shrink-0 bg-[#030509] ${
                      isFeature ? "w-full sm:w-[54%] flex items-center" : "w-full"
                    }`}
                  >
                    <div className="relative w-full aspect-[4/5] overflow-hidden">
                      {product.image_url ? (
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          unoptimized={product.image_url.startsWith("/api/media/")}
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-[#030509] text-[#8994A5]">
                          <Layers className="h-10 w-10 text-[#1769FF]/50" />
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-[#1769FF]/0 transition-colors duration-300 group-hover:bg-[#1769FF]/12" />
                      {product.availability_status && (
                        <span className="absolute top-3 left-3 rounded-sm bg-[#030509]/90 border border-[#8FCBFF]/40 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[#8FCBFF]">
                          {product.availability_status}
                        </span>
                      )}
                    </div>
                  </Link>

                  <div
                    className={`flex flex-1 min-w-0 flex-col justify-between p-5 space-y-4 ${
                      isFeature ? "sm:p-6" : ""
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono-spec uppercase tracking-[0.18em]">
                        <span className="text-[#8FCBFF] truncate">{product.category_name}</span>
                        {product.brand && (
                          <span className="text-[#8994A5] shrink-0">{product.brand}</span>
                        )}
                      </div>
                      <Link href={`/products/${product.slug}`}>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#8FCBFF] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-xs sm:text-sm text-[#8994A5] line-clamp-3">
                        {product.short_description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#C4CCD6]/10 flex flex-wrap items-center justify-between gap-2.5">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C4CCD6] hover:text-white inline-flex items-center gap-1"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#8FCBFF]" />
                      </Link>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm bg-[#1769FF] px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-white hover:bg-[#1769FF]/90"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Asymmetric 4:5 Studio Category Catalogue */}
        {(!compactMode || filteredProducts.length === 0) && (
          <div className="mt-10 space-y-6">
            {filteredCategories.length === 0 ? (
              <div className="rounded-sm border border-[#C4CCD6]/12 bg-[#030509] p-10 text-center text-sm text-[#8994A5]">
                No product categories match &ldquo;{query}&rdquo;. Clear search or enquire directly via
                WhatsApp.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                {filteredCategories.map((cat, idx) => {
                  const isLead = idx === 0 || idx === 5;
                  const imgSrc = cat.image_url || `/images/products/${cat.slug}.webp`;
                  return (
                    <article
                      key={cat.slug}
                      className={`group studio-card rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#1769FF]/60 hover:shadow-[0_24px_60px_-20px_rgba(23,105,255,0.32)] ${
                        isLead
                          ? "lg:col-span-6 flex flex-col sm:flex-row"
                          : "lg:col-span-3 flex flex-col justify-between"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setPreviewCategory(cat)}
                        className={`relative block shrink-0 bg-[#030509] text-left cursor-pointer ${
                          isLead ? "w-full sm:w-[54%] flex items-center" : "w-full"
                        }`}
                        aria-label={`View details for ${cat.name}`}
                      >
                        <div className="relative w-full aspect-[4/5] overflow-hidden">
                          <Image
                            src={imgSrc}
                            alt={`${cat.name} automotive category preview`}
                            fill
                            unoptimized={imgSrc.startsWith("/api/media/")}
                            sizes={isLead ? "(max-width: 1024px) 100vw, 25vw" : "(max-width: 768px) 100vw, 25vw"}
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509] via-[#030509]/15 to-transparent opacity-85" />
                          <div className="pointer-events-none absolute inset-0 bg-[#1769FF]/0 transition-colors duration-300 group-hover:bg-[#1769FF]/14" />
                          <span className="absolute top-3 left-3 rounded-sm bg-[#030509]/85 border border-[#C4CCD6]/20 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.18em] text-[#8FCBFF]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="absolute bottom-3 right-3 rounded-sm bg-[#030509]/85 border border-[#1769FF]/40 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.14em] uppercase text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 inline-flex items-center gap-1">
                            <Eye className="h-3 w-3 text-[#8FCBFF]" />
                            <span>Details</span>
                          </span>
                        </div>
                      </button>

                      <div
                        className={`flex flex-1 min-w-0 flex-col justify-between p-5 space-y-4 ${
                          isLead ? "sm:p-6" : ""
                        }`}
                      >
                        <div className="space-y-2">
                          <span className="block font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#8FCBFF]">
                            Illustrative Preview
                          </span>
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#8FCBFF] transition-colors">
                            {cat.name}
                          </h3>
                          <p className="text-xs sm:text-sm leading-relaxed text-[#8994A5]">
                            {cat.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#C4CCD6]/10 flex flex-wrap items-center justify-between gap-2.5">
                          <button
                            type="button"
                            onClick={() => setPreviewCategory(cat)}
                            className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C4CCD6] hover:text-white inline-flex items-center gap-1"
                          >
                            <span>View Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#8FCBFF]" />
                          </button>

                          <a
                            href={buildWhatsAppUrl(
                              buildCategoryEnquiryMessage(cat.name),
                              whatsappNumber
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-sm border border-[#1769FF]/50 bg-[#1769FF]/15 px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-white hover:bg-[#1769FF]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#8FCBFF]" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Category Details Preview Modal */}
      <AnimatePresence>
        {previewCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030509]/92 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={previewCategory.name}
          >
            <div className="relative w-full max-w-3xl studio-card rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <button
                type="button"
                onClick={() => setPreviewCategory(null)}
                aria-label="Close details"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-sm border border-[#C4CCD6]/25 bg-[#030509]/90 text-white hover:border-[#1769FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="md:col-span-5 relative aspect-[4/5] bg-[#030509]">
                <Image
                  src={
                    previewCategory.image_url ||
                    `/images/products/${previewCategory.slug}.webp`
                  }
                  alt={previewCategory.name}
                  fill
                  unoptimized={Boolean(
                    previewCategory.image_url?.startsWith("/api/media/")
                  )}
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="font-mono-spec text-[10px] tracking-[0.22em] uppercase text-[#8FCBFF]">
                    4 LINE CAR DECORS • Category Preview
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white uppercase">
                    {previewCategory.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#C4CCD6]/90">
                    {previewCategory.description}
                  </p>
                  <div className="rounded-sm border border-[#C4CCD6]/15 bg-[#030509] p-4 text-xs text-[#8994A5] leading-relaxed">
                    Illustrative studio category visual. Confirm current stock, brand options,
                    and vehicle-specific fitment pricing directly with our Coimbatore team.
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      buildCategoryEnquiryMessage(previewCategory.name),
                      whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#1769FF]/90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <Link
                    href={`/products?category=${previewCategory.slug}`}
                    onClick={() => setPreviewCategory(null)}
                    className="inline-flex items-center justify-center rounded-sm border border-[#C4CCD6]/25 px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:border-[#8FCBFF]"
                  >
                    Open Category Page
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
