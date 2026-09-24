import type * as React from "react";
import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { SiteFooterProps } from "../SiteFooter/SiteFooter.type.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { SiteLayoutSlotMap } from "./SiteLayout.styles.js";

/**
 * Props for {@link SiteLayout}: full page shell (header, main, footer) wrapping page content.
 */
export type SiteLayoutOwnProps = {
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

export type SiteLayoutProps = SiteLayoutOwnProps &
  CreateSlotsAndSlotProps<SiteLayoutSlotMap>;
