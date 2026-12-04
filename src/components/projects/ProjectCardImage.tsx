'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ProjectCardImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}

export function ProjectCardImage({
  src,
  alt,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
}: ProjectCardImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="w-full h-full flex items-center justify-center px-4 text-center text-xs font-bold text-[#687785]">
        {alt}
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div
          className="absolute inset-0 z-10 animate-pulse bg-[#E8EDEF]"
          aria-hidden="true"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`object-contain object-center transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
