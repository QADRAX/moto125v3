"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import type { MainHeaderProps } from "./MainHeader.type.js";
import { mainHeaderStyles } from "./MainHeader.styles.js";

/**
 * Main site header bar (logo + desktop nav / mobile bar).
 * When sticky, uses fixed positioning and a spacer so content is not covered.
 * Prefer {@link SiteHeader} when you also need the mobile drawer wired together.
 */
export function MainHeader({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  menuOpen = false,
  onOpenMenu,
  onSearch,
  showSearch = true,
  sticky = true,
  className,
  id = "main-header",
  slots,
  slotProps,
}: MainHeaderProps) {
  const slot = useSlots(mainHeaderStyles, {
    slots,
    slotProps,
    className,
    extras: {
      root: {
        id,
        sx: sticky
          ? {
              position: "fixed",
              inset: "x0",
              top: "0",
              zIndex: "header",
              bg: "white",
              border: "primaryThick",
            }
          : {
              zIndex: "header",
              bg: "white",
              border: "primaryThick",
            },
      },
      bar: {
        siteName,
        logoUrl,
        logoAlt,
        navItems,
        menuOpen,
        onOpenMenu,
        onSearch,
        showSearch,
      },
    },
  });

  const bar = (
    <slot.root.Component {...slot.root.props}>
      <slot.bar.Component {...slot.bar.props} />
    </slot.root.Component>
  );

  if (!sticky) return bar;

  return (
    <>
      {bar}
      <slot.spacer.Component {...slot.spacer.props} />
    </>
  );
}
