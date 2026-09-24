"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { HeaderBrand } from "../../molecules/HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { cn } from "../../../../utils/cn.js";
import type { SiteHeaderProps } from "./SiteHeader.type.js";

/** Matches bar height (MobileHeaderBar + desktop row). */
const HEADER_BAR_H = "h-12";

/**
 * Site header (logo-only, no hero/ad).
 * When sticky, uses fixed positioning so it stays visible while the page scrolls
 * (avoids sticky failing inside short wrappers / Storybook iframes).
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
  className,
  id = "main-header",
}: SiteHeaderProps) {
  const bar = (
    <Box
      component="header"
      id={id}
      className={cn(
        "z-50 bg-white border-b-[3px] border-[var(--color-primary)]",
        sticky && "fixed inset-x-0 top-0",
        className,
      )}
    >
      <Box className="mx-auto max-w-page px-4 sm:px-6">
        <Box className="md:hidden">
          <MobileHeaderBar
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            menuOpen={menuOpen}
            onOpenMenu={onOpenMenu ?? (() => undefined)}
          />
        </Box>

        <Box className="hidden md:block w-full">
          <Box className={cn(HEADER_BAR_H, "flex items-center gap-4")}>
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
        </Box>
      </Box>
    </Box>
  );

  if (!sticky) return bar;

  return (
    <>
      {bar}
      {/* Reserve space so content is not hidden under the fixed bar */}
      <Box aria-hidden className={HEADER_BAR_H} />
    </>
  );
}
