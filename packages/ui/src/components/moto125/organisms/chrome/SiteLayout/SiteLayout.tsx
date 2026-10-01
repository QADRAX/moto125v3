"use client";

import * as React from "react";
import { Main } from "../../../../generic/atoms/layout/Main/Main.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { SiteHeader } from "../SiteHeader/SiteHeader.js";
import { SiteFooter } from "../SiteFooter/SiteFooter.js";
import type { SiteFooterProps } from "../SiteFooter/SiteFooter.type.js";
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
  footerExtraNavSlot,
  onSearch,
  showSearch = true,
  stickyHeader = true,
}: SiteLayoutProps) {
  const footerProps: SiteFooterProps = React.useMemo(
    () => ({
      siteName,
      siteDescription: siteDescription ?? undefined,
      logoUrl,
      logoAlt: logoAlt ?? undefined,
      navLinks: footerNavLinks,
      socialLinks,
      bottom: footerBottom,
      extraNavSlot: footerExtraNavSlot,
    }),
    [
      siteName,
      siteDescription,
      logoUrl,
      logoAlt,
      footerNavLinks,
      socialLinks,
      footerBottom,
      footerExtraNavSlot,
    ],
  );

  return (
    <Stack direction="column" gap="none" minHeight="screen" bg="bg">
      <SiteHeader
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        onSearch={onSearch}
        showSearch={showSearch}
        sticky={stickyHeader}
      />
      <Main flex={1}>{children}</Main>
      <Box data-site-layout-footer="">
        <SiteFooter {...footerProps} />
      </Box>
    </Stack>
  );
}
