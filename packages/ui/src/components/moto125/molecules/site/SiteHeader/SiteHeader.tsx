"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { AppHeader } from "../../../../generic/atoms/layout/AppHeader/AppHeader.js";
import { HeaderBar } from "../HeaderBar/HeaderBar.js";
import type { SiteHeaderProps } from "./SiteHeader.type.js";

/**
 * Sticky site header bar (logo + desktop nav / mobile bar).
 * When sticky, uses fixed positioning and a spacer so content is not covered.
 * Pair with {@link MobileDrawer} from {@link SiteLayout} using shared menu state.
 */
export function SiteHeader({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  menuOpen = false,
  onOpenMenu,
  onSearch,
  showSearch = true,
  sticky = true,
  id = "main-header",
  Link,
  searchLabels,
  navLabels,
  mobileLabels,
}: SiteHeaderProps) {
  const bar = (
    <AppHeader id={id} sticky={sticky}>
      <HeaderBar
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        menuOpen={menuOpen}
        onOpenMenu={onOpenMenu}
        onSearch={onSearch}
        showSearch={showSearch}
        Link={Link}
        searchLabels={searchLabels}
        navLabels={navLabels}
        mobileLabels={mobileLabels}
      />
    </AppHeader>
  );

  if (!sticky) return bar;

  return (
    <>
      {bar}
      <Box aria-hidden height="lg" />
    </>
  );
}
