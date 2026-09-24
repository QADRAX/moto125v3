"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HeaderBrand } from "../HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import type { HeaderBarProps } from "./HeaderBar.type.js";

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
}: HeaderBarProps) {
  return (
    <Box sx={{ pageGutter: true }}>
      <Box sx={{ visibleUntil: "md" }}>
        <MobileHeaderBar
          siteName={siteName}
          logoUrl={logoUrl}
          logoAlt={logoAlt}
          menuOpen={menuOpen}
          onOpenMenu={onOpenMenu ?? (() => undefined)}
        />
      </Box>

      <Box sx={{ visibleFrom: "md", width: "full" }}>
        <Box
          sx={{
            height: "header",
            display: "flex",
            alignItems: "center",
            gap: "md",
          }}
        >
          <HeaderBrand
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            size="bar"
          />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <HeaderNav
              items={navItems}
              align="center"
              showSearch={showSearch}
              onSearch={onSearch}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
