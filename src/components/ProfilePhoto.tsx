"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/content";

interface ProfilePhotoProps {
  className?: string;
  fallbackTextClassName?: string;
  alt?: string;
}

export function ProfilePhoto({
  className = "",
  fallbackTextClassName = "text-2xl",
  alt = "Meet Ukani",
}: ProfilePhotoProps) {
  const [failed, setFailed] = useState(false);
  const src = SITE_CONFIG.photoPath || "/meet-cutout.webp";

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#111111] font-condensed tracking-tight text-[#F5EAD6] ${className}`}
      >
        <span className={fallbackTextClassName}>MU</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`bg-[#0a0a0a] object-cover object-top transition-[filter] duration-300 saturate-[0.9] sepia-[0.08] md:hover:saturate-100 md:hover:sepia-0 ${className}`}
    />
  );
}
