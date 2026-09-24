"use client";

import * as React from "react";
import { MainHeader } from "../../../molecules/chrome/MainHeader/MainHeader.js";
import { MobileDrawer } from "../../../molecules/chrome/MobileDrawer/MobileDrawer.js";
import type { SiteHeaderProps } from "./SiteHeader.type.js";

/**
 * Site header for every moto125 page: sticky {@link MainHeader} + shared {@link MobileDrawer}.
 *
 * Do not wrap this in a short container — that breaks fixed positioning.
 * {@link MainHeader} manages the fixed bar + spacer itself.
 */
export function SiteHeader({
  siteName,
  logoUrl,
  logoAlt,
  navItems = [],
  onSearch,
  showSearch = true,
  sticky = true,
  className,
}: SiteHeaderProps) {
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
      <MainHeader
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
