import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { StructuredData } from "@/components/StructuredData";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ContactLocationSection } from "@/components/home/ContactLocationSection";
import {
  getActiveBrands,
  getActiveCategories,
  getActiveGalleryCategories,
  getPublishedGalleryItems,
  getPublishedProducts,
  getPublishedServices,
  getSeoForRoute,
  getSiteSettings,
} from "@/lib/data";
import { getInstagramIntegration, getReviewsIntegration } from "@/lib/integrations";
import type {
  SiteSettings,
  ServiceItem,
  GalleryItem,
  GalleryCategoryItem,
} from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForRoute("home");
  if (!seo) return {};
  return {
    title: seo.meta_title,
    description: seo.meta_description,
    keywords: seo.keywords.split(",").map((k) => k.trim()),
    openGraph: {
      title: seo.og_title || seo.meta_title,
      description: seo.og_description || seo.meta_description,
      images: ["/images/hero-porsche-911.jpg"],
    },
  };
}

async function LiveGalleryWrapper({
  settings,
  galleryItems,
  galleryCategories,
}: {
  settings: SiteSettings;
  galleryItems: GalleryItem[];
  galleryCategories: GalleryCategoryItem[];
}) {
  const instagram = await getInstagramIntegration(settings);
  return (
    <GallerySection
      items={galleryItems}
      galleryCategories={galleryCategories}
      instagram={instagram}
      whatsappNumber={settings.whatsapp_number}
      compactMode
    />
  );
}

async function LiveReviewsAndContactWrapper({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const reviewsData = await getReviewsIntegration(settings);
  return (
    <>
      <ReviewsSection reviewsData={reviewsData} />
      <ContactLocationSection
        settings={settings}
        services={services}
        liveHoursText={reviewsData.liveHoursText}
        sourcePage="home"
      />
    </>
  );
}

export default async function HomePage() {
  const [
    settings,
    services,
    categories,
    products,
    brands,
    galleryItems,
    galleryCategories,
  ] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getActiveCategories(),
    getPublishedProducts(),
    getActiveBrands(),
    getPublishedGalleryItems(),
    getActiveGalleryCategories(),
  ]);

  return (
    <>
      <StructuredData settings={settings} services={services} />
      <Navbar
        whatsappNumber={settings.whatsapp_number}
        primaryPhone={settings.primary_phone}
        address={settings.address}
        instagramUrl={settings.instagram_url}
        instagramHandle={settings.instagram_handle}
      />

      <main className="flex-1">
        <HeroSection settings={settings} />
        <AboutSection settings={settings} />
        <ServicesSection
          services={services}
          whatsappNumber={settings.whatsapp_number}
        />
        <ProductsSection
          categories={categories}
          products={products}
          whatsappNumber={settings.whatsapp_number}
          compactMode
        />
        <BrandsSection
          brands={brands}
          whatsappNumber={settings.whatsapp_number}
        />

        <Suspense
          fallback={
            <div className="bg-[#080D17] py-24 text-center text-xs font-mono-spec uppercase tracking-[0.22em] text-[#8994A5]">
              Loading Showroom Gallery...
            </div>
          }
        >
          <LiveGalleryWrapper
            settings={settings}
            galleryItems={galleryItems}
            galleryCategories={galleryCategories}
          />
        </Suspense>

        <Suspense
          fallback={
            <div className="bg-[#030509] py-24 text-center text-xs font-mono-spec uppercase tracking-[0.22em] text-[#8994A5]">
              Syncing Verified Reviews &amp; Location...
            </div>
          }
        >
          <LiveReviewsAndContactWrapper settings={settings} services={services} />
        </Suspense>
      </main>

      <Footer settings={settings} services={services} />
      <MobileStickyBar
        primaryPhone={settings.primary_phone}
        whatsappNumber={settings.whatsapp_number}
      />
    </>
  );
}
