import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ProductsCatalogueClient } from "@/components/ProductsCatalogueClient";
import {
  getActiveCategories,
  getPublishedProducts,
  getPublishedServices,
  getSeoForRoute,
  getSiteSettings,
} from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForRoute("products");
  if (!seo) return { title: "Products" };
  return {
    title: seo.meta_title,
    description: seo.meta_description,
    keywords: seo.keywords.split(",").map((k) => k.trim()),
  };
}

async function ProductsPageContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const [settings, categories, products, services] = await Promise.all([
    getSiteSettings(),
    getActiveCategories(),
    getPublishedProducts(),
    getPublishedServices(),
  ]);

  return (
    <>
      <Navbar
        whatsappNumber={settings.whatsapp_number}
        primaryPhone={settings.primary_phone}
        address={settings.address}
        instagramUrl={settings.instagram_url}
        instagramHandle={settings.instagram_handle}
      />

      <main className="flex-1 bg-[#030509] pt-28 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#1769FF]" />
              <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                4 LINE CAR DECORS • CATALOGUE
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.02em] text-white uppercase">
              Automotive Products
            </h1>
            <p className="text-base text-[#C4CCD6]/85 leading-relaxed">
              Browse verified product categories and showroom additions. Enquire directly on
              WhatsApp for vehicle-specific compatibility, model availability, and exact pricing.
            </p>
          </div>

          <ProductsCatalogueClient
            categories={categories}
            products={products}
            whatsappNumber={settings.whatsapp_number}
            initialCategory={sp.category || "all"}
            initialQuery={sp.q || ""}
          />
        </div>
      </main>

      <Footer settings={settings} services={services} />
      <MobileStickyBar
        primaryPhone={settings.primary_phone}
        whatsappNumber={settings.whatsapp_number}
      />
    </>
  );
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#030509] flex items-center justify-center font-mono-spec text-xs uppercase tracking-[0.24em] text-[#8994A5]">
          Loading Showroom Catalogue...
        </div>
      }
    >
      <ProductsPageContent searchParams={searchParams} />
    </Suspense>
  );
}
