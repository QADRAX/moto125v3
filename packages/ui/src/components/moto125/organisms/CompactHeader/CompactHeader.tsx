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
      className={cn(
        "compact-header bg-white border-b-[3px] border-[var(--color-primary)]",
        className,
      )}
      aria-hidden="true"
    >
      <Box className="mx-auto max-w-page px-4 sm:px-6">
        <Box className="h-12 hidden md:flex items-center gap-4">
          <HeaderBrand
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            size="bar"
          />
          <Box className="flex-1 min-w-0">
            <HeaderNav
              items={navItems}
              align="center"
              showSearch={showSearch}
              onSearch={onSearch}
            />
          </Box>
        </Box>
        <Box className="md:hidden">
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
