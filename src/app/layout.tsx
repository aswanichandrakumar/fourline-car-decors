import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { getSiteBaseUrl } from "@/lib/site-url";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = getSiteBaseUrl();

export const viewport: Viewport = {
  themeColor: "#030509",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "4 LINE CAR DECORS | Premium Car Accessories & Customization in Coimbatore",
    template: "%s | 4 LINE CAR DECORS Coimbatore",
  },
  description:
    "4 LINE CAR DECORS at Nehru Stadium Building, VOC Park, Coimbatore — premium car accessories, seat covers, car audio systems, Android infotainment, LED lighting, sun control films, and precision installation.",
  keywords: [
    "Car accessories in Coimbatore",
    "Car decor shop in Coimbatore",
    "Car seat covers in Coimbatore",
    "Car audio systems in Coimbatore",
    "Car modification in Coimbatore",
    "Premium car accessories in Coimbatore",
    "4 LINE CAR DECORS",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "4 LINE CAR DECORS",
    title: "4 LINE CAR DECORS — Elevate Your Drive | Coimbatore",
    description:
      "Premium Car Accessories. Precision Installation. Exceptional Style. Nehru Stadium Building, Shop No. 5, VOC Park, Coimbatore – 641018.",
    images: [
      {
        url: "/images/hero-porsche-911.jpg",
        width: 1344,
        height: 756,
        alt: "4 LINE CAR DECORS Premium Automotive Customization Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "4 LINE CAR DECORS | Premium Car Accessories in Coimbatore",
    description:
      "Premium Car Accessories. Precision Installation. Exceptional Style.",
    images: ["/images/hero-porsche-911.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${jetbrains.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#030509] text-white selection:bg-[#1769FF] selection:text-white">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
