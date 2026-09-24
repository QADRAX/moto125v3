"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HeaderBrand } from "../../../molecules/chrome/HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { cn } from "../../../../../utils/cn.js";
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
  className,
}: CompactHeaderProps) {
  return (
    <Box
      sx={{
        zIndex: "header",
        bg: "white",
        border: "primaryThick",
      }}
      className={cn("compact-header", className)}
      aria-hidden="true"
    >
      <Box sx={{ pageGutter: true }}>
        <Box
          sx={{
            height: "header",
            flexFrom: "md",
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
        <Box sx={{ visibleUntil: "md" }}>
          <MobileHeaderBar
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            menuOpen={menuOpen}
            onOpenMenu={onOpenMenu ?? (() => undefined)}
          />
        </Box>
      </Box>
    </Box>
  );
}
