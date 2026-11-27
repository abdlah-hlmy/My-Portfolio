import React from 'react';

export const HandDrawnLogoUnderline: React.FC<{ className?: string }> = ({ className = "w-28 h-2.5 text-[#35B5DC]" }) => (
  <svg className={className} viewBox="0 0 140 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M4 6.5C38 3.2 92 2.8 136 5.5"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      className="draw-stroke"
    />
  </svg>
);

export const HandDrawnWavyUnderline: React.FC<{ className?: string }> = ({ className = "w-full h-3.5 text-[#35B5DC]" }) => (
  <svg className={className} viewBox="0 0 220 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M4 9.5C45 4.5 92 3.8 140 6.5C175 8.5 198 6.8 216 5.2"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      className="draw-stroke"
    />
  </svg>
);

export const HandDrawnSectionUnderline: React.FC<{ className?: string }> = ({ className = "w-28 h-2.5 text-[#35B5DC]" }) => (
  <svg className={className} viewBox="0 0 120 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M3 6.2C32 3.5 78 3.8 117 6.8"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      className="draw-stroke"
    />
  </svg>
);

export const HandDrawnDivider: React.FC<{ className?: string }> = ({ className = "w-full h-4 text-[#4AB8D5]/75" }) => (
  <svg className={className} viewBox="0 0 1200 14" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M2 7.5C180 3.8 360 10.2 540 6.5C720 2.8 900 9.6 1080 5.8C1130 4.8 1170 6.2 1198 7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="draw-stroke"
    />
  </svg>
);

export const HandDrawnHeaderWave: React.FC<{ className?: string }> = ({ className = "w-full h-3 text-[#35B5DC]" }) => (
  <svg className={className} viewBox="0 0 1440 12" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M0 6.5C120 2.5 240 10.5 360 6.2C480 2 600 9.8 720 6C840 2.2 960 10 1080 6C1200 2.2 1320 9.5 1440 5.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const HandDrawnStar: React.FC<{ className?: string }> = ({ className = "w-5 h-5 text-[#35B5DC]" }) => (
  <svg className={className} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M14.2 3.5L16.9 10.6L24.5 11.2L18.7 16.1L20.6 23.5L14.2 19.4L7.8 23.5L9.7 16.1L3.9 11.2L11.5 10.6L14.2 3.5Z"
      fill="currentColor"
      fillOpacity="0.35"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HandDrawnCurvedArrow: React.FC<{ className?: string }> = ({ className = "w-14 h-16 text-[#4AB8D5]" }) => (
  <svg className={className} viewBox="0 0 70 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M44 6C56 18 58 46 38 62C30 68 22 69 14 68"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeDasharray="4 4"
      className="draw-stroke"
    />
    <path
      d="M22 60L12 68L22 74"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HandDrawnLoopArrow: React.FC<{ className?: string }> = ({ className = "w-28 h-24 text-[#4AB8D5]" }) => (
  <svg className={className} viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M22 14C28 38 44 58 64 58C76 58 80 48 72 44C62 39 54 52 64 66C74 79 92 84 108 82"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeDasharray="4 4"
      className="draw-stroke"
    />
    <path
      d="M99 75L110 82L101 90"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HandDrawnAvailabilityBadge: React.FC<{ text: string; className?: string }> = ({ text, className = "" }) => (
  <div className={`inline-flex items-center gap-2.5 ${className}`}>
    {/* Right-side sketch rays */}
    <svg className="w-5 h-6 text-[#4AB8D5]" viewBox="0 0 20 24" fill="none" aria-hidden="true">
      <path d="M4 5L14 8M2 12L13 12M5 19L14 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>

    <div className="relative px-5 py-1.5 rounded-full bg-[#77CCE5]/45 text-[#173B5D] text-sm font-bold tracking-normal">
      <span>{text}</span>
    </div>

    {/* Left-side sketch rays */}
    <svg className="w-5 h-6 text-[#4AB8D5]" viewBox="0 0 20 24" fill="none" aria-hidden="true">
      <path d="M16 5L6 8M18 12L7 12M15 19L6 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  </div>
);

export const HandDrawnButtonRays: React.FC<{ side: 'left' | 'right'; className?: string }> = ({ side, className = "w-5 h-6 text-[#4AB8D5]" }) => (
  <svg
    className={`${className} ${side === 'left' ? 'scale-x-[-1]' : ''}`}
    viewBox="0 0 20 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M4 5L14 8M2 12L13 12M5 19L14 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const HandDrawnPenCircle: React.FC<{ className?: string }> = ({ className = "w-full h-full text-[#35B5DC]" }) => (
  <svg className={className} viewBox="0 0 180 56" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M12 29C10 12 48 5 94 6C144 7 171 17 169 30C167 45 129 50 86 49C36 48 16 39 19 25"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className="draw-stroke"
    />
  </svg>
);

export const HandDrawnWireframeSketch: React.FC<{ className?: string }> = ({ className = "w-full h-auto" }) => (
  <svg className={className} viewBox="0 0 380 310" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    {/* Subtle paper shadow card */}
    <rect x="26" y="28" width="328" height="248" rx="16" fill="#FFFFFF" fillOpacity="0.65" stroke="#D8E0E3" strokeWidth="1.5" />

    {/* Hand-drawn paperclip at top right */}
    <path
      d="M318 14V44C318 50 310 50 310 44V22C310 18 315 18 315 22V40"
      stroke="#35B5DC"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Hand-drawn browser top bar */}
    <path d="M28 62C120 60 245 63 352 61" stroke="#D8E0E3" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="50" cy="45" r="4.5" stroke="#35B5DC" strokeWidth="1.6" />
    <circle cx="65" cy="45" r="4.5" stroke="#4AB8D5" strokeWidth="1.6" />
    <circle cx="80" cy="45" r="4.5" stroke="#D8E0E3" strokeWidth="1.6" />
    <path d="M115 45H275" stroke="#D8E0E3" strokeWidth="2.5" strokeLinecap="round" />

    {/* Sketched hero block inside browser */}
    <path d="M210 92H324" stroke="#173B5D" strokeWidth="4" strokeLinecap="round" className="draw-stroke" />
    <path d="M235 108H324" stroke="#173B5D" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.55" />
    <path d="M250 124H324" stroke="#35B5DC" strokeWidth="3" strokeLinecap="round" className="draw-stroke" />

    {/* Sketched CTA pill inside browser */}
    <rect x="248" y="142" width="76" height="24" rx="8" fill="#173B5D" />
    <path d="M266 154H306" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

    {/* Sketched illustration box on left of wireframe */}
    <rect x="52" y="88" width="132" height="82" rx="10" fill="#35B5DC" fillOpacity="0.1" stroke="#35B5DC" strokeWidth="1.6" strokeDasharray="5 4" />
    <path d="M74 148L98 122L118 139L142 112L164 148" stroke="#35B5DC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="draw-stroke" />
    <circle cx="86" cy="110" r="8" stroke="#4AB8D5" strokeWidth="1.8" />

    {/* 3 mini cards inside wireframe */}
    <rect x="52" y="190" width="84" height="62" rx="8" fill="#F7F6F0" stroke="#D8E0E3" strokeWidth="1.4" />
    <path d="M66 208H120M66 222H106" stroke="#687785" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
    <rect x="148" y="190" width="84" height="62" rx="8" fill="#F7F6F0" stroke="#D8E0E3" strokeWidth="1.4" />
    <path d="M162 208H216M162 222H202" stroke="#687785" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
    <rect x="244" y="190" width="80" height="62" rx="8" fill="#35B5DC" fillOpacity="0.12" stroke="#4AB8D5" strokeWidth="1.4" />
    <path d="M258 208H308M258 222H296" stroke="#173B5D" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />

    {/* Hand-drawn margin star & squiggle outside card */}
    <path
      d="M16 184L18.5 190.5L25 191L20 195.2L21.5 201.5L16 198L10.5 201.5L12 195.2L7 191L13.5 190.5L16 184Z"
      fill="#35B5DC"
      fillOpacity="0.35"
      stroke="#35B5DC"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M358 140C368 152 367 170 356 182" stroke="#4AB8D5" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 4" />
  </svg>
);

// Keep backward-compatible alias if any other page imports HandDrawnUnderline
export const HandDrawnUnderline = HandDrawnLogoUnderline;
export const HandDrawnArrow = HandDrawnCurvedArrow;
export const HandDrawnBadge = HandDrawnAvailabilityBadge;
