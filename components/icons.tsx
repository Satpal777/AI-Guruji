import React from "react";

export function GuruijiMark() {
  return (
    <svg
      aria-hidden="true"
      className="size-9"
      fill="none"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="36" height="36" rx="12" fill="var(--primary)" opacity="0.1" />
      {/* Sleek Geometric Lotus Mark */}
      <path d="M20 8 C 26 16, 32 20, 20 32 C 8 20, 14 16, 20 8 Z" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 18 C 16 22, 20 26, 20 32 C 12 28, 8 22, 12 18 Z" fill="var(--accent)" opacity="0.85" />
      <path d="M28 18 C 24 22, 20 26, 20 32 C 28 28, 32 22, 28 18 Z" fill="var(--accent)" opacity="0.85" />
    </svg>
  );
}

export function CapabilityIcon({ name }: { name: string }) {
  return (
    <svg
      aria-hidden="true"
      className="size-10 mb-5 text-foreground"
      fill="none"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width="40" height="40" rx="12" fill="var(--primary)" opacity="0.1" />
      
      {name === "learn" ? (
        // Diya (oil lamp) on an Open Book (Vidya)
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Open Book */}
          <path d="M10 26 C 10 26, 15 24, 20 24 C 25 24, 30 26, 30 26" opacity="0.7" />
          <path d="M10 30 C 10 30, 15 28, 20 28 C 25 28, 30 30, 30 30" />
          <path d="M10 26 L 10 30" opacity="0.7" />
          <path d="M20 24 L 20 28" opacity="0.7" />
          <path d="M30 26 L 30 30" opacity="0.7" />
          {/* Diya Base */}
          <path d="M14 20 C 14 24, 26 24, 26 20 Z" fill="var(--primary)" stroke="none" opacity="0.2" />
          <path d="M14 20 C 14 24, 26 24, 26 20 Z" />
          {/* Flame */}
          <path d="M20 10 C 17 15, 17 19, 20 20 C 23 19, 23 15, 20 10 Z" fill="var(--primary)" stroke="none" />
          <path d="M20 13 C 19 16, 19 18, 20 19 C 21 18, 21 16, 20 13 Z" fill="var(--accent)" stroke="none" />
        </g>
      ) : null}

      {name === "write" ? (
        // Peacock Feather Quill (Mor Pankh)
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Feather body */}
          <path d="M26 12 C 30 16, 30 22, 26 26 C 22 30, 16 30, 12 26" opacity="0.8" />
          {/* Quill stem */}
          <path d="M12 28 C 18 22, 22 18, 28 12" />
          {/* Feather barbs */}
          <path d="M16 24 L 20 20" opacity="0.6" />
          <path d="M18 26 L 22 22" opacity="0.6" />
          <path d="M20 28 L 24 24" opacity="0.6" />
          <path d="M22 18 L 26 14" opacity="0.6" />
          <path d="M24 20 L 28 16" opacity="0.6" />
          <path d="M26 22 L 30 18" opacity="0.6" />
          {/* Peacock Eye / Mor Pankh Eye */}
          <circle cx="28" cy="12" r="3" fill="var(--accent)" stroke="none" />
          <path d="M25 9 C 28 6, 34 12, 31 15 C 28 18, 22 12, 25 9 Z" />
          {/* Paper line */}
          <path d="M8 32 L 20 32" stroke="var(--primary)" />
        </g>
      ) : null}

      {name === "plan" ? (
        // Stepwell / Architectural Arch (Baori)
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Outer Mughal Arch */}
          <path d="M10 28 L 10 18 C 10 12, 30 12, 30 18 L 30 28" />
          <path d="M14 28 L 14 20 C 14 16, 26 16, 26 20 L 26 28" opacity="0.5" />
          {/* Inner Stepwell stairs */}
          <path d="M14 28 L 18 28 L 18 24 L 22 24 L 22 28 L 26 28" />
          {/* Center pillar/line */}
          <line x1="20" y1="12" x2="20" y2="24" stroke="var(--accent)" />
          {/* Base */}
          <line x1="8" y1="32" x2="32" y2="32" stroke="var(--primary)" />
        </g>
      ) : null}

      {name === "think" ? (
        // Minimalist Chakra / Mandala (Meditation & Cosmic Order)
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Inner glowing core */}
          <circle cx="20" cy="20" r="4" fill="var(--primary)" stroke="none" opacity="0.2" />
          <circle cx="20" cy="20" r="4" />
          {/* Chakra spokes/petals */}
          <path d="M20 10 L 20 16" stroke="var(--accent)" />
          <path d="M20 24 L 20 30" stroke="var(--accent)" />
          <path d="M10 20 L 16 20" stroke="var(--accent)" />
          <path d="M24 20 L 30 20" stroke="var(--accent)" />
          <path d="M13 13 L 17 17" opacity="0.6" />
          <path d="M27 27 L 23 23" opacity="0.6" />
          <path d="M13 27 L 17 23" opacity="0.6" />
          <path d="M27 13 L 23 17" opacity="0.6" />
          {/* Orbiting dot */}
          <circle cx="20" cy="8" r="1.5" fill="var(--primary)" stroke="none" />
        </g>
      ) : null}
    </svg>
  );
}
