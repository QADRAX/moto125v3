"use client";

import * as React from "react";
import { SiteHeader } from "../SiteHeader/SiteHeader.js";
import { MobileDrawer } from "../MobileDrawer/MobileDrawer.js";
import type { SiteChromeProps } from "./SiteChrome.type.js";

/**
 * Page header chrome for every moto125 page:
 * sticky/fixed SiteHeader + one shared mobile drawer.
 * No dual header / IntersectionObserver.
 *
 * Important: do not wrap the header in a short container — that breaks
 * `position: sticky`. SiteHeader manages fixed + spacer itself.
 */
export function SiteChrome({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  onSearch,
  showSearch = true,
  sticky = true,
  className,
}: SiteChromeProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <SiteHeader
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onSearch={onSearch}
        showSearch={showSearch}
        sticky={sticky}
        className={className}
      />
      <MobileDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        items={navItems}
      />
    </>
  );
}
