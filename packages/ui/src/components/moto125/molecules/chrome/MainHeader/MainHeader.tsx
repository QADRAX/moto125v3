"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HeaderBar } from "../HeaderBar/HeaderBar.js";
import { cn } from "../../../../../utils/cn.js";
import type { MainHeaderProps } from "./MainHeader.type.js";

/**
 * Main site header bar (logo + desktop nav / mobile bar).
 * When sticky, uses fixed positioning and a spacer so content is not covered.
 * Prefer {@link SiteHeader} when you also need the mobile drawer wired together.
 */
export function MainHeader({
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
}: MainHeaderProps) {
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

  if (!sticky) return bar;

  return (
    <>
      {bar}
      <Box aria-hidden sx={{ height: "header" }} />
    </>
  );
}
