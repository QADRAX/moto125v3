"use client";

import * as React from "react";
import { Main } from "../../../../generic/atoms/layout/Main/Main.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { SiteHeader } from "../../../molecules/chrome/SiteHeader/SiteHeader.js";
import { SiteFooter } from "../../../molecules/chrome/SiteFooter/SiteFooter.js";
import { MobileDrawer } from "../MobileDrawer/MobileDrawer.js";
import type { SiteFooterProps } from "../../../molecules/chrome/SiteFooter/SiteFooter.type.js";
import type { SiteLayoutProps } from "./SiteLayout.type.js";

/**
 * Base page layout for every moto125 page: sticky site header + drawer + main + footer.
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
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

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
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <MobileDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        items={navItems}
      />
      <Main flex={1}>{children}</Main>
      <Box data-site-layout-footer="">
        <SiteFooter {...footerProps} />
      </Box>
    </Stack>
  );
}
