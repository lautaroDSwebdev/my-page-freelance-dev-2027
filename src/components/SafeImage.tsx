"use client";

import React, { useState } from "react";
import { normalizePublicPath } from "@/data/portfolioData";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: "project" | "avatar" | "icon";
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  variant = "project",
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = normalizePublicPath(src);
  const label = fallbackLabel || alt;

  if (!resolvedSrc || hasError) {
    if (variant === "icon") {
      const short = label.slice(0, 2).toUpperCase();
      return (
        <span
          aria-label={alt}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-xs font-mono font-semibold text-cyan-300 ring-1 ring-slate-700"
        >
          {short}
        </span>
      );
    }

    if (variant === "avatar") {
      const initials = label
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("");

      return (
        <div
          aria-label={alt}
          className={`flex items-center justify-center bg-gradient-to-br from-emerald-500/20 via-slate-800 to-cyan-500/20 text-3xl font-bold tracking-tight text-slate-200 ${className}`}
        >
          {initials || "LD"}
        </div>
      );
    }

    return (
      <div
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 p-6 text-center ${className}`}
      >
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-300">
          Preview web
        </span>
        <span className="max-w-[220px] text-base font-semibold text-slate-100">
          {label}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
