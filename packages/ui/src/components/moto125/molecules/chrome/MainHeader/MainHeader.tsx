"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { AppHeader } from "../../../../generic/atoms/layout/AppHeader/AppHeader.js";
import { HeaderBar } from "../HeaderBar/HeaderBar.js";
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
  id = "main-header",
}: MainHeaderProps) {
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
