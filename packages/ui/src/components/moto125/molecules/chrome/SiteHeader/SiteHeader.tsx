"use client";

import { MainHeader } from "../MainHeader/MainHeader.js";
import type { SiteHeaderProps } from "./SiteHeader.type.js";

/**
 * Sticky site header bar (MainHeader). Pair with {@link MobileDrawer} from
 * {@link SiteLayout} (or the host) using shared `menuOpen` / `onOpenMenu` state.
 */
export function SiteHeader({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  onSearch,
  showSearch = true,
  sticky = true,
  menuOpen = false,
  onOpenMenu,
}: SiteHeaderProps) {
  return (
    <MainHeader
      siteName={siteName}
      logoUrl={logoUrl}
      logoAlt={logoAlt}
      navItems={navItems}
      menuOpen={menuOpen}
      onOpenMenu={onOpenMenu}
      onSearch={onSearch}
      showSearch={showSearch}
      sticky={sticky}
    />
  );
}
