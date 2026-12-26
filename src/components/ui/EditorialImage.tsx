"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
  objectPosition = "center center",
  fallbackLabel,
  fallbackClassName,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label={alt}
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-[#D9CBB9] via-[#CFC0AC] to-[#B6A38C]",
          fallbackClassName
        )}
      >
        {fallbackLabel && (
          <span className="font-serif text-4xl tracking-[0.18em] text-cream/80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={cn("arvela-photo object-cover", className)}
    />
  );
}