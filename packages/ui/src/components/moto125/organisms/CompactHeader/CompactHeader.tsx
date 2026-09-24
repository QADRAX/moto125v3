"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { HeaderBrand } from "../../molecules/HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { cn } from "../../../../utils/cn.js";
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
      variant="siteHeader"
      className={cn("compact-header", className)}
      aria-hidden="true"
    >
      <Box variant="pageGutter">
        <Box variant="desktopFlex">
          <HeaderBrand
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            size="bar"
          />
          <Box variant="headerFill">
            <HeaderNav
              items={navItems}
              align="center"
              showSearch={showSearch}
              onSearch={onSearch}
            />
          </Box>
        </Box>
        <Box variant="mobileOnly">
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
