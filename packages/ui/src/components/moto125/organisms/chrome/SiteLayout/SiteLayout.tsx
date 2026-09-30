"use client";

import * as React from "react";
import { Main } from "../../../../generic/atoms/layout/Main/Main.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { SiteHeader } from "../SiteHeader/SiteHeader.js";
import { SiteFooter } from "../SiteFooter/SiteFooter.js";
import type { SiteFooterProps } from "../SiteFooter/SiteFooter.type.js";
import {
  SiteLayoutChromeProvider,
  useSiteLayoutChrome,
} from "../../../../../contexts/SiteLayoutChrome/SiteLayoutChrome.js";
import type { SiteLayoutProps } from "./SiteLayout.type.js";

/**
 * Base page layout for every moto125 page: sticky site header + main + footer.
 * CatalogBrowseLayout can claim the footer and fuse it under its bottom dock.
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

  const embeddedFooter = React.useMemo(
    () => <SiteFooter {...footerProps} embedded />,
    [footerProps],
  );

  return (
    <SiteLayoutChromeProvider footer={embeddedFooter}>
      <SiteLayoutBody
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        onSearch={onSearch}
        showSearch={showSearch}
        stickyHeader={stickyHeader}
        footerProps={footerProps}
      >
        {children}
      </SiteLayoutBody>
    </SiteLayoutChromeProvider>
  );
}

function SiteLayoutBody({
  children,
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  onSearch,
  showSearch,
  stickyHeader,
  footerProps,
}: {
  children: React.ReactNode;
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems?: SiteLayoutProps["navItems"];
  onSearch?: SiteLayoutProps["onSearch"];
  showSearch: boolean;
  stickyHeader: boolean;
  footerProps: SiteFooterProps;
}) {
  const chrome = useSiteLayoutChrome();
  const footerClaimed = chrome?.footerClaimed ?? false;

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
      {footerClaimed ? null : (
        <div data-site-layout-footer>
          <SiteFooter {...footerProps} />
        </div>
      )}
    </Stack>
  );
}
