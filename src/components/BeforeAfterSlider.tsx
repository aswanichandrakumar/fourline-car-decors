"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  title: string;
}

export function BeforeAfterSlider({ beforeUrl, afterUrl, title }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison for ${title}`}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(position)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
        if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
      }}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) {
          updateFromClientX(e.clientX);
        }
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-sm border border-[#C4CCD6]/20 bg-[#030509] cursor-ew-resize touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
    >
      {/* After Image (Full Base) */}
      <img
        src={afterUrl}
        alt={`${title} — After customization`}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />

      {/* Before Image (Clipped Overlay) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeUrl}
          alt={`${title} — Before customization`}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 left-3 rounded-sm bg-[#030509]/85 border border-[#C4CCD6]/25 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#C4CCD6]">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-sm bg-[#1769FF]/90 px-2.5 py-1 font-mono-spec text-[10px] tracking-[0.18em] uppercase text-white">
        After
      </span>

      {/* Divider Line & Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_16px_rgba(143,203,255,0.85)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#8FCBFF] bg-[#030509]/95 text-white shadow-[0_0_24px_rgba(23,105,255,0.7)]">
          <MoveHorizontal className="h-4 w-4 text-[#8FCBFF]" />
        </div>
      </div>
    </div>
  );
}
