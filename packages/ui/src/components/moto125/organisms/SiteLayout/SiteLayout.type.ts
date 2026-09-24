import type * as React from "react";
import type { NavMenuItem } from "../header/navModel.js";
import type { SiteFooterProps } from "../SiteFooter/SiteFooter.type.js";

export type SiteLayoutProps = {
  children: React.ReactNode;
  siteName: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  navItems?: NavMenuItem[];
  siteDescription?: string | null;
  footerNavLinks?: SiteFooterProps["navLinks"];
  socialLinks?: SiteFooterProps["socialLinks"];
  footerBottom?: SiteFooterProps["bottom"];
  onSearch?: (query: string) => void;
  showSearch?: boolean;
  stickyHeader?: boolean;
  className?: string;
  mainClassName?: string;
};
