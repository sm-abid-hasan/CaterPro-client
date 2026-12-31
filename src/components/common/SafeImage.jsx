"use client";
import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/lib/constants";


export default function SafeImage({ src, alt = "", className = "", ...props }) {
  const [failed, setFailed] = useState(false);
  return (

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
