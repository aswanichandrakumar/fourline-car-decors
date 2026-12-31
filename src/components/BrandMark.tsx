import Link from "next/link";

interface BrandMarkProps {
  href?: string;
  compact?: boolean;
}

export function BrandMark({ href = "/", compact = false }: BrandMarkProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF] rounded-sm"
      aria-label="4 LINE CAR DECORS Home"
    >
      {/* Four precision architectural LED light-blade bars */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-[#C4CCD6]/25 bg-[#080D17] transition-colors duration-300 group-hover:border-[#1769FF]/70">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          <path
            d="M4 6.5H20"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M6.5 10.2H19.5"
            stroke="#C4CCD6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M4 13.9H17.5"
            stroke="#8FCBFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7 17.6H20"
            stroke="#1769FF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.22em] text-white uppercase ${
            compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
          }`}
        >
          4 LINE
        </span>
        <span className="font-mono-spec text-[9px] sm:text-[10px] tracking-[0.34em] text-[#8FCBFF] uppercase mt-1">
          CAR DECORS
        </span>
      </span>
    </Link>
  );
}
