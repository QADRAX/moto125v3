"use client";

import { cn } from "../../../../../utils/cn.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { SiteLayoutProps } from "./SiteLayout.type.js";
import { siteLayoutStyles } from "./SiteLayout.styles.js";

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
  slots,
  slotProps,
}: SiteLayoutProps) {
  const slot = useSlots(siteLayoutStyles, {
    slots,
    slotProps,
    className: cn(className),
    extras: { main: { className: cn(mainClassName) } },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component
        {...slot.header.props}
        siteName={siteName}
        logoUrl={logoUrl}
        logoAlt={logoAlt}
        navItems={navItems}
        onSearch={onSearch}
        showSearch={showSearch}
        sticky={stickyHeader}
      />
      <slot.main.Component {...slot.main.props}>{children}</slot.main.Component>
      <slot.footer.Component
        {...slot.footer.props}
        siteName={siteName}
        siteDescription={siteDescription ?? undefined}
        logoUrl={logoUrl}
        logoAlt={logoAlt ?? undefined}
        navLinks={footerNavLinks}
        socialLinks={socialLinks}
        bottom={footerBottom}
      />
    </slot.root.Component>
  );
}
