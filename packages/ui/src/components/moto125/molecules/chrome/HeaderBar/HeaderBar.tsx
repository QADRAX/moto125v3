"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { HeaderBarProps } from "./HeaderBar.type.js";
import { headerBarStyles } from "./HeaderBar.styles.js";

/**
 * Shared header bar content: mobile hamburger row + desktop brand/nav.
 * Shell chrome (sticky, compact CSS class) lives on {@link MainHeader} / {@link CompactHeader}.
 */
export function HeaderBar({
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
}: HeaderBarProps) {
  const slot = useSlots(headerBarStyles, {
    slots,
    slotProps,
    className,
    extras: {
      mobileBar: {
        siteName,
        logoUrl,
        logoAlt,
        menuOpen,
        onOpenMenu: onOpenMenu ?? (() => undefined),
      },
      brand: { siteName, logoUrl, logoAlt, size: "bar" as const },
      nav: {
        items: navItems,
        align: "center" as const,
        showSearch,
        onSearch,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.mobileShell.Component {...slot.mobileShell.props}>
        <slot.mobileBar.Component {...slot.mobileBar.props} />
      </slot.mobileShell.Component>

      <slot.desktopShell.Component {...slot.desktopShell.props}>
        <slot.desktopRow.Component {...slot.desktopRow.props}>
          <slot.brand.Component {...slot.brand.props} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <slot.nav.Component {...slot.nav.props} />
          </Box>
        </slot.desktopRow.Component>
      </slot.desktopShell.Component>
    </slot.root.Component>
  );
}
