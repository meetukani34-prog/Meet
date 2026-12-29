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
  const src = SITE_CONFIG.photoPath;

  if (!src || failed) {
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
      className={`object-cover object-top transition-[filter] duration-300 md:grayscale-[30%] md:hover:grayscale-0 ${className}`}
    />
  );
}
