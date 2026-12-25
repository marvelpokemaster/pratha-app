"use client";

import { useState } from "react";

interface SafeImageProps {
  src?: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = "h-full w-full object-cover",
  loading = "lazy",
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const effectiveSrc = !src || failedSrc === src ? fallbackSrc : src;

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading={loading}
      onError={() => {
        if (src && failedSrc !== src) {
          setFailedSrc(src);
        }
      }}
      className={className}
    />
  );
}
