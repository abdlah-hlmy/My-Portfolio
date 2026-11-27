import React from 'react';

export const PaperMarginDetails: React.FC = () => {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Top-right subtle pen star */}
      <svg
        className="absolute top-[6%] right-[3%] w-32 h-32 text-[#4AB8D5]/30 hidden md:block"
        viewBox="0 0 130 130"
        fill="none"
      >
        <path
          d="M92 48L95 55L102 56L97 61L98 68L92 64L86 68L87 61L82 56L89 55L92 48Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Upper-left subtle pen spiral & cross mark */}
      <svg
        className="absolute top-[21%] left-[2.5%] w-36 h-36 text-[#4AB8D5]/30 hidden lg:block"
        viewBox="0 0 140 140"
        fill="none"
      >
        <path
          d="M36 52C46 42 62 46 58 58C54 68 40 66 42 56C44 48 58 48 66 62"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M22 96L30 104M30 96L22 104" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Mid-right faint hand-drawn bracket */}
      <svg
        className="absolute top-[38%] right-[1.5%] w-24 h-36 text-[#35B5DC]/28 hidden lg:block"
        viewBox="0 0 100 140"
        fill="none"
      >
        <path
          d="M62 22C48 26 46 54 56 68C46 82 48 110 62 116"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="28" cy="50" r="3" stroke="currentColor" strokeWidth="1.4" />
      </svg>

      {/* Mid-left faint dashed arc */}
      <svg
        className="absolute top-[56%] left-[2.5%] w-36 h-36 text-[#4AB8D5]/30 hidden md:block"
        viewBox="0 0 140 140"
        fill="none"
      >
        <path
          d="M16 86C48 54 92 48 128 68"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="4 5"
        />
        <path d="M112 98V110M106 104H118" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Lower-right scattered pen star & squiggle */}
      <svg
        className="absolute top-[74%] right-[2.5%] w-36 h-36 text-[#35B5DC]/28 hidden md:block"
        viewBox="0 0 140 140"
        fill="none"
      >
        <path
          d="M84 34L87 41L94 42L89 47L90 54L84 50L78 54L79 47L74 42L81 41L84 34Z"
          fill="currentColor"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path d="M40 62C46 56 54 66 60 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Lower-left subtle pen loop */}
      <svg
        className="absolute top-[88%] left-[3%] w-32 h-28 text-[#4AB8D5]/28 hidden lg:block"
        viewBox="0 0 130 110"
        fill="none"
      >
        <path
          d="M22 44C38 26 72 28 84 48C94 64 76 82 58 74C46 68 48 52 64 50"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="102" cy="30" r="2.5" fill="currentColor" />
      </svg>
    </div>
  );
};
