"use client";
import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";

// A normal <img> that shows a placeholder if the link is missing or broken.
export default function SafeImage({ src, alt = "", className = "", ...props }) {
  const [failed, setFailed] = useState(false);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={!src || failed ? PLACEHOLDER_IMAGE : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...props}
    />
  );
}
