import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { SiteSettings } from "@/lib/types";

interface AboutSectionProps {
  settings: SiteSettings;
}

const PILLARS = [
  {
    code: "01",
    title: "Premium Accessories",
    detail: "Curated cabin, acoustic, lighting, and exterior enhancements built for discerning drivers.",
  },
  {
    code: "02",
    title: "Quality Products",
    detail: "Dependable hardware and upholstery materials selected for durability in Indian conditions.",
  },
  {
    code: "03",
    title: "Customised Solutions",
    detail: "Every build is tailored around your exact vehicle platform, daily usage, and aesthetic taste.",
  },
  {
    code: "04",
    title: "Professional Installation",
    detail: "Clean coupler-friendly wiring, neat trim alignment, and careful panel handling.",
  },
  {
    code: "05",
    title: "Attention to Finishing",
    detail: "Factory-clean stitch tucking, hidden routing, and calibrated beam & audio alignment.",
  },
  {
    code: "06",
    title: "Customer Satisfaction",
    detail: "Transparent showroom guidance at VOC Park with thorough post-fitment inspection.",
  },
];

export function AboutSection({ settings }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#080D17] py-20 sm:py-28 border-t border-[#C4CCD6]/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-[#1769FF]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Studio Frame */}
          <Reveal className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-sm border border-[#C4CCD6]/20 bg-[#030509]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={settings.about_image_url || "/images/about-showroom.jpg"}
                  alt="4 LINE CAR DECORS Coimbatore precision detailing and customization studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              {/* Subtle metallic studio caption bar */}
              <div className="flex items-center justify-between border-t border-[#C4CCD6]/15 bg-[#030509]/95 px-5 py-3.5">
                <span className="font-mono-spec text-[11px] tracking-[0.22em] uppercase text-[#C4CCD6]">
                  NEHRU STADIUM • SHOP NO. 5
                </span>
                <span className="font-mono-spec text-[11px] tracking-[0.2em] uppercase text-[#8FCBFF]">
                  COIMBATORE
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Narrative + 6 Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal delay={0.1}>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-10 bg-[#1769FF]" />
                  <span className="font-mono-spec text-[11px] tracking-[0.26em] uppercase text-[#8FCBFF]">
                    Showroom Craftsmanship
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.1] tracking-[0.02em] text-white uppercase">
                  {settings.about_heading}
                </h2>
                <p className="text-base leading-relaxed text-[#C4CCD6]/85">
                  {settings.about_description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 border-t border-[#C4CCD6]/15 pt-7">
                {PILLARS.map((pillar) => (
                  <div key={pillar.code} className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-spec text-[11px] text-[#1769FF]">
                        {pillar.code}
                      </span>
                      <h3 className="font-display text-sm font-semibold tracking-[0.06em] uppercase text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#8994A5]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
