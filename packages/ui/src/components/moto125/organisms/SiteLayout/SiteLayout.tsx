"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { SiteChrome } from "../SiteChrome/SiteChrome.js";
import { SiteFooter } from "../SiteFooter/SiteFooter.js";
import { cn } from "../../../../utils/cn.js";
import type { SiteLayoutProps } from "./SiteLayout.type.js";

/**
 * Base page layout for every moto125 page: sticky header chrome + main + footer.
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
    <Box
      className={cn(
        "min-h-screen flex flex-col bg-[var(--color-bg)]",
        className,
      )}
    >
      <SiteChrome
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        onSearch={onSearch}
        showSearch={showSearch}
        sticky={stickyHeader}
      />
      <Box component="main" className={cn("flex-1", mainClassName)}>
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
    </Box>
  );
}
