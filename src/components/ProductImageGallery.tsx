"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";
import type { ProductMediaItem } from "@/lib/types";

interface ProductImageGalleryProps {
  productName: string;
  images: ProductMediaItem[];
}

export function ProductImageGallery({
  productName,
  images,
}: ProductImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = images[selectedIndex] ?? images[0];

  if (!current) {
    return (
      <div className="aspect-[4/5] w-full flex items-center justify-center bg-[#080D17] rounded-sm border border-[#C4CCD6]/20">
        <Layers className="h-16 w-16 text-[#1769FF]/50" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#C4CCD6]/20 bg-[#080D17]">
        <Image
          src={current.url}
          alt={current.alt || productName}
          fill
          unoptimized={current.url.startsWith("/api/media/")}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
          {images.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View image ${idx + 1} for ${productName}`}
              className={`relative aspect-[4/5] overflow-hidden rounded-sm border transition-all ${
                idx === selectedIndex
                  ? "border-[#1769FF] ring-1 ring-[#1769FF]"
                  : "border-[#C4CCD6]/20 opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={img.url}
                alt={img.alt || `${productName} view ${idx + 1}`}
                fill
                unoptimized={img.url.startsWith("/api/media/")}
                sizes="100px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
