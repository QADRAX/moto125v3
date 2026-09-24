"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { HeaderBrand } from "../../molecules/HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { cn } from "../../../../utils/cn.js";
import type { SiteHeaderProps } from "./SiteHeader.type.js";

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
      variant={sticky ? "siteHeaderFixed" : "siteHeader"}
      className={cn(className)}
    >
      <Box variant="pageGutter">
        <Box variant="mobileOnly">
          <MobileHeaderBar
            siteName={siteName}
            logoUrl={logoUrl}
            logoAlt={logoAlt}
            menuOpen={menuOpen}
            onOpenMenu={onOpenMenu ?? (() => undefined)}
          />
        </Box>

        <Box variant="desktopOnly">
          <Box variant="headerBar">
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
        </Box>
      </Box>
    </Box>
  );

  if (!sticky) return bar;

  return (
    <>
      {bar}
      {/* Reserve space so content is not hidden under the fixed bar */}
      <Box aria-hidden variant="headerSpacer" />
    </>
  );
}
