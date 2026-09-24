"use client";

import { cn } from "../../../../../utils/cn.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { CompactHeaderProps } from "./CompactHeader.type.js";
import { compactHeaderStyles } from "./CompactHeader.styles.js";

/**
 * Fixed compact header shown after scrolling past the main header.
 * Visibility is controlled via `body.show-compact-header` (see HeaderWatcher).
 */
export function CompactHeader({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  menuOpen = false,
  onOpenMenu,
  onSearch,
  showSearch = true,
  className,
  slots,
  slotProps,
}: CompactHeaderProps) {
  const slot = useSlots(compactHeaderStyles, {
    slots,
    slotProps,
    extras: {
      root: { className: cn("compact-header", className) },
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

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.bar.Component {...slot.bar.props} />
    </slot.root.Component>
  );
}
