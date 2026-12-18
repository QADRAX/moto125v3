"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { Main } from "../../../../shared/atoms/layout/Main/Main.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { SiteHeader } from "../../../molecules/site/SiteHeader/SiteHeader.js";
import { SiteFooter } from "../../../molecules/site/SiteFooter/SiteFooter.js";
import { MobileDrawer } from "../../../molecules/site/MobileDrawer/MobileDrawer.js";
import { ArticleSearchDialog } from "../../search/ArticleSearchDialog/ArticleSearchDialog.js";
import { BrowseChromeProvider } from "../../browse/BrowseChrome/BrowseChrome.js";
import { BrowseChromeTop } from "../../browse/BrowseChromeTop/BrowseChromeTop.js";
import { BrowseChromeBottom } from "../../browse/BrowseChromeBottom/BrowseChromeBottom.js";
import type { SiteFooterProps } from "../../../molecules/site/SiteFooter/SiteFooter.type.js";
import type { SiteLayoutProps } from "./SiteLayout.type.js";

/**
 * Base page layout for every moto125 page: sticky site header + drawer + main + footer.
 * Sole Context consumer for the site shell (`Link` + messages → labels).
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
  searchArticles,
  showSearch = true,
  stickyHeader = true,
}: SiteLayoutProps) {
  const { Link } = useUi();
  const m = useUiMessages();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const searchLabels = React.useMemo(() => ({ open: m.chrome.search }), [m]);

  const navLabels = React.useMemo(() => ({ empty: m.chrome.noTypes }), [m]);

  const mobileLabels = React.useMemo(
    () => ({ openMenu: m.chrome.openMenu }),
    [m],
  );

  const drawerLabels = React.useMemo(
    () => ({
      mainMenu: m.chrome.mainMenu,
      closeMenu: m.chrome.closeMenu,
      search: m.chrome.search,
    }),
    [m],
  );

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
      Link,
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
      Link,
    ],
  );

  return (
    <Stack direction="column" gap="none" minHeight="screen" bg="bg">
      <SiteHeader
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        onOpenSearch={() => setSearchOpen(true)}
        searchOpen={searchOpen}
        showSearch={showSearch}
        sticky={stickyHeader}
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        Link={Link}
        searchLabels={searchLabels}
        navLabels={navLabels}
        mobileLabels={mobileLabels}
      />
      {showSearch ? (
        <ArticleSearchDialog
          open={searchOpen}
          onOpenChange={setSearchOpen}
          onSearch={onSearch}
          searchArticles={searchArticles}
        />
      ) : null}
      <MobileDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        items={navItems}
        labels={drawerLabels}
        Link={Link}
      />
      <BrowseChromeProvider>
        <Main flex={1}>
          <BrowseChromeTop />
          {children}
          {/* Inside Main so sticky bottom meets the footer when content ends. */}
          <BrowseChromeBottom />
        </Main>
      </BrowseChromeProvider>
      <Box data-site-layout-footer="">
        <SiteFooter {...footerProps} />
      </Box>
    </Stack>
  );
}
