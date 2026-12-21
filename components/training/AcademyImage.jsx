"use client";

import { useState } from "react";
import Image from "next/image";

export default function AcademyImage({ src, alt, className, sizes, eager = false, initials, objectPosition }) {
  const [failed, setFailed] = useState(false);
  const resolvedAlt = alt ?? "";

  if (failed || !src) {
    return (
      <div className={`academy-image-fallback ${className || ""}`} role="img" aria-label={resolvedAlt || "Image unavailable"}>
        <span>{initials || "NexCraft Academy"}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={resolvedAlt}
      className={className}
      width={1200}
      height={750}
      sizes={sizes || "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"}
      priority={eager}
      loading={eager ? "eager" : "lazy"}
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => setFailed(true)}
    />
  );
}
