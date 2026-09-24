"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HeaderBrand } from "../../../molecules/chrome/HeaderBrand/HeaderBrand.js";
import { HeaderNav } from "../HeaderNav/HeaderNav.js";
import { MobileHeaderBar } from "../MobileHeaderBar/MobileHeaderBar.js";
import { cn } from "../../../../../utils/cn.js";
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
      sx={
        sticky
          ? {
              position: "fixed",
              inset: "x0",
              top: "0",
              zIndex: "header",
              bg: "white",
              border: "primaryThick",
            }
          : {
              zIndex: "header",
              bg: "white",
              border: "primaryThick",
            }
      }
      className={cn(className)}
    >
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
    </Box>
  );

  if (!sticky) return bar;

  return (
    <>
      {bar}
      {/* Reserve space so content is not hidden under the fixed bar */}
      <Box aria-hidden sx={{ height: "header" }} />
    </>
  );
}
