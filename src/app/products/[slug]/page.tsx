import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Layers, MessageCircle, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ProductImageGallery } from "@/components/ProductImageGallery";
import {
  getProductBySlug,
  getPublishedServices,
  getRelatedProducts,
  getSiteSettings,
} from "@/lib/data";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.brand ? product.brand + " " : ""}${product.name}`,
    description: product.short_description,
    openGraph: {
      title: `${product.name} | 4 LINE CAR DECORS Coimbatore`,
      description: product.short_description,
      images: product.image_url ? [product.image_url] : ["/images/hero-porsche-911.jpg"],
    },
  };
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, product, services] = await Promise.all([
    getSiteSettings(),
    getProductBySlug(slug),
    getPublishedServices(),
  ]);

  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product.category_id, product.id);
  const waHref = buildWhatsAppUrl(
    buildProductEnquiryMessage(product.name, product.brand),
    settings.whatsapp_number
  );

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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 font-mono-spec text-xs tracking-[0.18em] uppercase text-[#8FCBFF] hover:text-white mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Catalogue</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <ProductImageGallery
                  productName={product.name}
                  images={product.images}
                />
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-spec text-xs tracking-[0.22em] uppercase text-[#8FCBFF]">
                    {product.category_name}
                  </span>
                  {product.brand && (
                    <>
                      <span className="text-[#C4CCD6]/30">•</span>
                      <span className="font-mono-spec text-xs tracking-[0.22em] uppercase text-white">
                        {product.brand}
                      </span>
                    </>
                  )}
                  {product.availability_status && (
                    <span className="rounded-sm border border-[#8FCBFF]/40 bg-[#080D17] px-2.5 py-1 font-mono-spec text-[10px] uppercase tracking-widest text-[#8FCBFF]">
                      {product.availability_status}
                    </span>
                  )}
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
                  {product.name}
                </h1>

                <p className="text-base leading-relaxed text-[#C4CCD6]/90">
                  {product.full_description || product.short_description}
                </p>

                {product.specs.length > 0 && (
                  <div className="rounded-sm border border-[#C4CCD6]/15 bg-[#080D17] divide-y divide-[#C4CCD6]/10">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                      >
                        <span className="font-mono-spec text-xs uppercase tracking-wider text-[#8994A5]">
                          {spec.label}
                        </span>
                        <span className="text-white font-medium text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-sm border border-[#C4CCD6]/15 bg-[#080D17] p-4 text-xs text-[#8994A5]">
                  Exact pricing and vehicle-specific fitment accessories are confirmed directly
                  by our Coimbatore showroom desk.
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-white shadow-[0_0_28px_rgba(23,105,255,0.45)] hover:bg-[#1769FF]/90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire for Price</span>
                  </a>
                  <a
                    href={`tel:${settings.primary_phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C4CCD6]/25 bg-[#080D17] px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-white hover:border-[#8FCBFF]"
                  >
                    <Phone className="h-4 w-4 text-[#8FCBFF]" />
                    <span>Call {settings.primary_phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="border-t border-[#C4CCD6]/12 pt-14 space-y-6">
              <h2 className="font-display text-2xl font-semibold text-white uppercase">
                Related in {product.category_name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="group studio-card rounded-sm overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[4/5] bg-[#030509] overflow-hidden">
                        {item.image_url ? (
                          <Image
                            src={item.image_url}
                            alt={item.name}
                            fill
                            unoptimized={item.image_url.startsWith("/api/media/")}
                            sizes="(max-width: 768px) 100vw, 25vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <Layers className="h-8 w-8 text-[#1769FF]/50" />
                          </div>
                        )}
                      </div>
                      <div className="p-4 space-y-1">
                        <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#8FCBFF]">
                          {item.brand || item.category_name}
                        </span>
                        <h3 className="font-display text-base font-medium text-white group-hover:text-[#8FCBFF] transition-colors">
                          {item.name}
                        </h3>
                      </div>
                    </div>
                    <div className="px-4 pb-4 flex items-center justify-between text-xs text-[#8994A5]">
                      <span>View Product</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8FCBFF]" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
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

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#030509] flex items-center justify-center font-mono-spec text-xs uppercase tracking-[0.24em] text-[#8994A5]">
          Loading Product...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
