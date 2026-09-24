"use client";

import * as React from "react";
import { useUi } from "../../../../contexts/UiProvider/UiProvider.js";
import { Image } from "../../../generic/atoms/Image/Image.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { cn } from "../../../../utils/cn.js";
import type { HeaderBrandProps } from "./HeaderBrand.type.js";

/** Pixel heights kept in sync with class map — fixed sizes avoid reflow flicker. */
const SIZE_PX = {
  sm: 28,
  md: 32,
  lg: 40,
  xl: 48,
  /** Shared by main + compact header bars (h-12). */
  bar: 32,
} as const;

const TEXT_SIZES = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl",
  xl: "text-3xl",
  bar: "text-xl",
} as const;

export function HeaderBrand({
  siteName,
  logoUrl,
  logoAlt,
  size = "bar",
  href = "/",
  className,
  onNavigate,
}: HeaderBrandProps) {
  const { Link } = useUi();
  const px = SIZE_PX[size];

  return (
    <Link
      href={href}
      className={cn("flex items-center gap-3 shrink-0", className)}
      aria-label={siteName}
      onClick={onNavigate}
    >
      {logoUrl ? (
        <Image
          src={logoUrl}
          alt={logoAlt ?? siteName}
          className="block w-auto max-w-none"
          style={{ height: px, width: "auto" }}
          width={Math.round(px * 4)}
          height={px}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
        />
      ) : (
        <Text
          component="span"
          className={cn(
            TEXT_SIZES[size],
            "font-heading font-bold text-[var(--color-heading)] leading-none",
          )}
        >
          {siteName}
        </Text>
      )}
    </Link>
  );
}
