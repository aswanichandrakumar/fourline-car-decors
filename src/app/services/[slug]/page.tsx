import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { EnquiryForm } from "@/components/EnquiryForm";
import {
  getPublishedServices,
  getServiceBySlug,
  getSiteSettings,
} from "@/lib/data";
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateStaticParams() {
  const services = await getPublishedServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.name} in Coimbatore`,
    description: service.short_description,
    openGraph: {
      title: `${service.name} | 4 LINE CAR DECORS Coimbatore`,
      description: service.short_description,
      images: [service.image_url],
    },
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, service, allServices] = await Promise.all([
    getSiteSettings(),
    getServiceBySlug(slug),
    getPublishedServices(),
  ]);

  if (!service) {
    notFound();
  }

  const related = allServices.filter((s) => s.slug !== service.slug).slice(0, 3);
  const waHref = buildWhatsAppUrl(
    buildServiceEnquiryMessage(service.name),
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
              href="/services"
              className="inline-flex items-center gap-2 font-mono-spec text-xs tracking-[0.18em] uppercase text-[#8FCBFF] hover:text-white mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Services</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 overflow-hidden rounded-sm border border-[#C4CCD6]/20 bg-[#080D17]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={service.image_url}
                    alt={service.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                  4 LINE CAR DECORS • COIMBATORE
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] text-white uppercase">
                  {service.name}
                </h1>
                <p className="text-base leading-relaxed text-[#C4CCD6]/90">
                  {service.full_description}
                </p>

                {service.highlights.length > 0 && (
                  <div className="rounded-sm border border-[#C4CCD6]/15 bg-[#080D17] p-6 space-y-3">
                    <h2 className="font-mono-spec text-xs tracking-[0.2em] uppercase text-white">
                      Showroom Standards
                    </h2>
                    <ul className="space-y-2.5">
                      {service.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5 text-sm text-[#C4CCD6]">
                          <Check className="h-4 w-4 text-[#1769FF] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-white shadow-[0_0_28px_rgba(23,105,255,0.45)] hover:bg-[#1769FF]/90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-[#C4CCD6]/12 pt-14">
            <div className="lg:col-span-6">
              <EnquiryForm
                services={allServices}
                sourcePage={`service:${service.slug}`}
                defaultInterest={service.name}
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-2xl font-semibold text-white uppercase">
                Other Showroom Disciplines
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className="group studio-card rounded-sm p-4 flex items-center gap-4"
                  >
                    <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-sm">
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-base font-medium text-white group-hover:text-[#8FCBFF] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#8994A5] line-clamp-2 mt-1">
                        {item.short_description}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8FCBFF] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer settings={settings} services={allServices} />
      <MobileStickyBar
        primaryPhone={settings.primary_phone}
        whatsappNumber={settings.whatsapp_number}
      />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#030509] flex items-center justify-center font-mono-spec text-xs uppercase tracking-[0.24em] text-[#8994A5]">
          Loading Service Details...
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
