import React from "react";

export function JaliWindow() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 120 120">
      {/* Background soft glow */}
      <rect x="18" y="18" width="84" height="84" rx="22" fill="var(--primary)" opacity="0.08" />
      {/* Outer Jali Frame */}
      <rect x="18" y="18" width="84" height="84" rx="22" stroke="var(--primary)" strokeWidth="4" />
      {/* Intricate Jali Interlocking Pattern */}
      <path d="M42 18 L 42 102 M 78 18 L 78 102 M 18 42 L 102 42 M 18 78 L 102 78" stroke="var(--primary)" strokeWidth="2.5" opacity="0.3" strokeLinecap="round" />
      <path d="M18 18 L 102 102 M 18 102 L 102 18" stroke="var(--primary)" strokeWidth="2.5" opacity="0.3" strokeLinecap="round" />
      {/* Center Motif (Lotus/Star of Knowledge) */}
      <path d="M60 42 L 66 54 L 78 60 L 66 66 L 60 78 L 54 66 L 42 60 L 54 54 Z" fill="var(--accent)" opacity="0.9" />
      <circle cx="60" cy="60" r="5" fill="var(--background)" />
    </svg>
  );
}

export function LearningArc() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 120 120">
      {/* Abstract Banyan Tree Canopy (Shelter/Wisdom) */}
      <path d="M16 72 C 6 36, 42 12, 60 22 C 78 12, 114 36, 104 72" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
      <path d="M36 82 C 30 56, 48 26, 60 36 C 72 26, 90 56, 84 82" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      {/* Trunk and Base */}
      <path d="M48 100 C 48 64, 60 36, 60 36 C 60 36, 72 64, 72 100" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
      <path d="M38 100 L 82 100" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function CodeMandala() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 120 120">
      {/* Outer Yantra Rings */}
      <circle cx="60" cy="60" r="44" stroke="var(--primary)" strokeWidth="4" strokeDasharray="10 6" opacity="0.4" />
      <circle cx="60" cy="60" r="32" stroke="var(--primary)" strokeWidth="2.5" opacity="0.6" />
      {/* Interlocking Shiva/Shakti Triangles (Creation/Building) */}
      <path d="M60 16 L 98 82 L 22 82 Z" stroke="var(--accent)" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <path d="M60 104 L 22 38 L 98 38 Z" stroke="var(--accent)" strokeWidth="3" fill="none" strokeLinejoin="round" opacity="0.75" />
      {/* Center Code Brackets seamlessly integrated */}
      <path d="M50 48 L 38 60 L 50 72" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70 48 L 82 60 L 70 72" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="60" r="5" fill="var(--primary)" />
    </svg>
  );
}

export function DecisionCompass() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 120 120">
      {/* Jantar Mantar / Astrolabe structure for work and direction */}
      <circle cx="60" cy="60" r="46" stroke="var(--primary)" strokeWidth="4" />
      <circle cx="60" cy="60" r="34" stroke="var(--primary)" strokeWidth="2" opacity="0.4" />
      <path d="M60 14 L 60 106 M 14 60 L 106 60" stroke="var(--primary)" strokeWidth="2" strokeDasharray="6 4" opacity="0.5" />
      
      {/* Orbital paths representing multiple work streams */}
      <ellipse cx="60" cy="60" rx="42" ry="16" stroke="var(--accent)" strokeWidth="2.5" transform="rotate(45 60 60)" opacity="0.7" />
      <ellipse cx="60" cy="60" rx="42" ry="16" stroke="var(--accent)" strokeWidth="2.5" transform="rotate(-45 60 60)" opacity="0.7" />
      
      {/* Dynamic Compass Needle / Directional Arrow */}
      <path d="M60 22 L 70 60 L 60 98 L 50 60 Z" fill="var(--primary)" opacity="0.9" />
      <path d="M60 22 L 70 60 L 50 60 Z" fill="var(--accent)" />
      
      {/* Anchor point */}
      <circle cx="60" cy="60" r="7" fill="var(--background)" stroke="var(--primary)" strokeWidth="3" />
      <circle cx="60" cy="60" r="2.5" fill="var(--accent)" />
    </svg>
  );
}
