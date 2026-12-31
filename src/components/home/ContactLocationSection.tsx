import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import type { ServiceItem, SiteSettings } from "@/lib/types";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface ContactLocationSectionProps {
  settings: SiteSettings;
  services: ServiceItem[];
  liveHoursText?: string[];
  sourcePage?: string;
}

export function ContactLocationSection({
  settings,
  services,
  liveHoursText = [],
  sourcePage = "home",
}: ContactLocationSectionProps) {
  const mapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();
  const mapQuery = encodeURIComponent(
    `${settings.business_name}, ${settings.address}`
  );
  const embedSrc = mapsApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        mapsApiKey
      )}&q=${mapQuery}`
    : `https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const hasAdminHours =
    settings.opening_hours_verified && settings.opening_hours.length > 0;
  const hasLiveHours = liveHoursText.length > 0;
  const waHref = buildWhatsAppUrl(buildGeneralEnquiryMessage(), settings.whatsapp_number);

  return (
    <section
      id="contact"
      className="relative bg-[#080D17] py-20 sm:py-28 border-t border-[#C4CCD6]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal immediate={sourcePage === "contact"}>
          <div className="space-y-3 max-w-2xl mb-12">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#1769FF]" />
              <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                Visit Our Coimbatore Showroom
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.02em] text-white uppercase">
              Location &amp; Contact
            </h2>
            <p className="text-sm sm:text-base text-[#8994A5]">
              Speak directly with our customization specialists or visit our bay at Nehru Stadium
              Building, VOC Park.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Address, Phones, Opening Hours, and Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="studio-card rounded-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#1769FF] shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-white uppercase">
                    {settings.business_name}
                  </h3>
                  <p className="text-sm text-[#C4CCD6]/90 leading-relaxed mt-1">
                    {settings.address}
                  </p>
                </div>
              </div>

              {/* Click-to-call numbers */}
              <div className="border-t border-[#C4CCD6]/12 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-2 font-mono-spec text-[11px] tracking-[0.2em] uppercase text-[#8FCBFF]">
                    <Phone className="h-3.5 w-3.5" />
                    <span>Direct Phone Lines</span>
                  </span>
                  <div className="flex flex-col space-y-1.5 font-mono-spec text-sm">
                    <a
                      href={`tel:${settings.primary_phone.replace(/\s+/g, "")}`}
                      className="text-white hover:text-[#8FCBFF] transition-colors font-medium"
                    >
                      {settings.primary_phone} (Primary)
                    </a>
                    {settings.secondary_phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="text-[#C4CCD6]/80 hover:text-[#8FCBFF] transition-colors"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Opening Hours (Verified only) */}
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-2 font-mono-spec text-[11px] tracking-[0.2em] uppercase text-[#8FCBFF]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Opening Hours</span>
                  </span>
                  {hasLiveHours ? (
                    <ul className="space-y-1 text-xs text-[#C4CCD6]">
                      {liveHoursText.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  ) : hasAdminHours ? (
                    <ul className="space-y-1 text-xs text-[#C4CCD6]">
                      {settings.opening_hours.map((entry) => (
                        <li key={entry.day} className="flex justify-between gap-3">
                          <span className="text-[#8994A5]">{entry.day}</span>
                          <span>
                            {entry.closed ? "Closed" : `${entry.open} – ${entry.close}`}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs leading-relaxed text-[#8994A5]">
                      Showroom hours are maintained from verified owner updates. Call{" "}
                      <a
                        href={`tel:${settings.primary_phone.replace(/\s+/g, "")}`}
                        className="text-white underline underline-offset-4"
                      >
                        {settings.primary_phone}
                      </a>{" "}
                      or message us on WhatsApp to confirm today&apos;s bay availability.
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={settings.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C4CCD6]/25 bg-[#030509] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:border-[#8FCBFF] transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#8FCBFF]" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#1769FF] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#1769FF]/90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Showroom</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-sm border border-[#C4CCD6]/20 bg-[#030509]">
              <iframe
                title="4 LINE CAR DECORS Google Maps Location"
                src={embedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 sm:h-80 w-full border-0 grayscale-[0.45] brightness-90 contrast-110"
              />
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-6">
            <EnquiryForm services={services} sourcePage={sourcePage} />
          </div>
        </div>
      </div>
    </section>
  );
}
