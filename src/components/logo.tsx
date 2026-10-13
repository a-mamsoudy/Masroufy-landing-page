import { useId } from "react";

/**
 * Masroufy mark (same as the mobile app icon): a rounded M — the pocket — with an amber coin dropping into it.
 * Source files: Masroufy Mobile interface/assets/brand.
 */
export function LogoMark({ size = 32 }: { size?: number }) {
  const gradient = `masroufy-g-${useId().replace(/:/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0F766E" />
          <stop offset="1" stopColor="#134E4A" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill={`url(#${gradient})`} />
      <path
        d="M27 73 V36 L50 59 L73 36 V73"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="27" r="8.5" fill="#F59E0B" />
      <path d="M50 23.5 V30.5" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function Logo() {
  return (
    <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 text-ink">
      <LogoMark />
      <span className="text-xl font-semibold tracking-[-0.01em]">Masroufy</span>
    </a>
  );
}
