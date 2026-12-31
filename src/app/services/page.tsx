import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { getPublishedServices, getSeoForRoute, getSiteSettings } from "@/lib/data";
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoForRoute("services");
  if (!seo) return { title: "Services" };
  return {
    title: seo.meta_title,
    description: seo.meta_description,
    keywords: seo.keywords.split(",").map((k) => k.trim()),
  };
}

export default async function ServicesPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 pb-12 border-b border-[#C4CCD6]/15">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#1769FF]" />
              <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                Confirmed Capabilities • Coimbatore
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.02em] text-white uppercase">
              Automotive Customization Services
            </h1>
            <p className="text-base text-[#C4CCD6]/85 leading-relaxed">
              Precision installation and bespoke accessories crafted for hatchbacks, sedans,
              SUVs, and performance vehicles at our VOC Park showroom.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {services.map((svc, idx) => (
              <article
                key={svc.slug}
                className="studio-card rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px] bg-[#030509] overflow-hidden">
                  <Image
                    src={svc.image_url}
                    alt={svc.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                  <span className="absolute top-4 left-4 rounded-sm bg-[#030509]/85 border border-[#C4CCD6]/25 px-3 py-1 font-mono-spec text-xs text-[#8FCBFF]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white uppercase">
                      {svc.name}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#C4CCD6]/85">
                      {svc.full_description}
                    </p>
                    {svc.highlights.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {svc.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#8994A5]">
                            <Check className="h-4 w-4 text-[#1769FF] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-[#C4CCD6]/12">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-2 rounded-sm border border-[#C4CCD6]/25 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:border-[#8FCBFF]"
                    >
                      <span>View Service Details</span>
                      <ArrowUpRight className="h-4 w-4 text-[#8FCBFF]" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        buildServiceEnquiryMessage(svc.name),
                        settings.whatsapp_number
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#1769FF] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#1769FF]/90"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
