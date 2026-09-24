"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { SiteHeader } from "../SiteHeader/SiteHeader.js";
import { SiteFooter } from "../SiteFooter/SiteFooter.js";
import { cn } from "../../../../../utils/cn.js";
import type { SiteLayoutProps } from "./SiteLayout.type.js";

/**
 * Base page layout for every moto125 page: sticky site header + main + footer.
 */
export function SiteLayout({
  children,
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  siteDescription,
  footerNavLinks = [],
  socialLinks = [],
  footerBottom,
  onSearch,
  showSearch = true,
  stickyHeader = true,
  className,
  mainClassName,
}: SiteLayoutProps) {
  return (
    <Stack
      direction="column"
      gap="none"
      sx={{
        minHeight: "screen",
        bg: "bg",
      }}
      className={cn(className)}
    >
      <SiteHeader
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        onSearch={onSearch}
        showSearch={showSearch}
        sticky={stickyHeader}
      />
      <Box component="main" sx={{ flex: 1 }} className={cn(mainClassName)}>
        {children}
      </Box>
      <SiteFooter
        siteName={siteName}
        siteDescription={siteDescription ?? undefined}
        logoUrl={logoUrl}
        logoAlt={logoAlt ?? undefined}
        navLinks={footerNavLinks}
        socialLinks={socialLinks}
        bottom={footerBottom}
      />
    </Stack>
  );
}
