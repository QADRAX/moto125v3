"use client";

import * as React from "react";
import { useSlots } from "../../../../../types/useSlots.js";
import type { SiteHeaderProps } from "./SiteHeader.type.js";
import { siteHeaderStyles } from "./SiteHeader.styles.js";

/**
 * Site header for every moto125 page: sticky {@link MainHeader} + shared {@link MobileDrawer}.
 *
 * Do not wrap this in a short container — that breaks fixed positioning.
 * {@link MainHeader} manages the fixed bar + spacer itself.
 */
export function SiteHeader({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  onSearch,
  showSearch = true,
  sticky = true,
  className,
  slots,
  slotProps,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const slot = useSlots(siteHeaderStyles, {
    slots,
    slotProps,
    extras: {
      mainHeader: {
        siteName,
        logoUrl,
        logoAlt,
        navItems,
        menuOpen,
        onOpenMenu: () => setMenuOpen(true),
        onSearch,
        showSearch,
        sticky,
        className,
      },
      mobileDrawer: {
        open: menuOpen,
        onClose: () => setMenuOpen(false),
        siteName,
        logoUrl,
        logoAlt,
        items: navItems,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.mainHeader.Component {...slot.mainHeader.props} />
      <slot.mobileDrawer.Component {...slot.mobileDrawer.props} />
    </slot.root.Component>
  );
}
