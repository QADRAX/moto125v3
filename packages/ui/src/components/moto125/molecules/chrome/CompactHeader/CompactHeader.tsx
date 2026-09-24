"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HeaderBar } from "../HeaderBar/HeaderBar.js";
import type { CompactHeaderProps } from "./CompactHeader.type.js";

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
}: CompactHeaderProps) {
  return (
    <Box compactHeaderShell aria-hidden="true">
      <HeaderBar
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        menuOpen={menuOpen}
        onOpenMenu={onOpenMenu}
        onSearch={onSearch}
        showSearch={showSearch}
      />
    </Box>
  );
}
