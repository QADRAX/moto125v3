"use client";

import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { HeaderBrandProps } from "./HeaderBrand.type.js";
import { headerBrandStyles } from "./HeaderBrand.styles.js";

/** Pixel heights kept in sync with class map — fixed sizes avoid reflow flicker. */
const SIZE_PX = {
  sm: 28,
  md: 32,
  lg: 40,
  xl: 48,
  /** Shared by main + compact header bars (h-12). */
  bar: 32,
} as const;

export function HeaderBrand({
  siteName,
  logoUrl,
  logoAlt,
  size = "bar",
  href = "/",
  className,
  onNavigate,
  slots,
  slotProps,
}: HeaderBrandProps) {
  const { Link } = useUi();
  const px = SIZE_PX[size];

  const slot = useSlots(headerBrandStyles, {
    slots,
    slotProps,
    className,
    extras: {
      root: {
        component: Link,
        href,
        "aria-label": siteName,
        onClick: onNavigate,
      },
      logo: {
        src: logoUrl ?? "",
        alt: logoAlt ?? siteName,
        style: { height: px, width: "auto" },
        width: Math.round(px * 4),
        height: px,
      },
      title: {
        sx: {
          fontSize: size === "bar" ? "lg" : "base",
        },
        children: siteName,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {logoUrl ? (
        <slot.logo.Component {...slot.logo.props} />
      ) : (
        <slot.title.Component {...slot.title.props} />
      )}
    </slot.root.Component>
  );
}
