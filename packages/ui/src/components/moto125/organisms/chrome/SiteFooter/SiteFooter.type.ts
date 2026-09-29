import type * as React from "react";
import type { BoxProps } from "../../../../generic/atoms/layout/Box/Box.type.js";
import type { AnchorProps } from "../../../../generic/atoms/actions/Anchor/Anchor.type.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";

export type FooterLink = { href: string; label: string };
export type SocialLink = {
  href: string;
  label: string;
  icon?: "youtube" | "github" | "facebook";
};

/**
 * Props for {@link SiteFooter}: site footer with links, social, and legal strip.
 */
export type SiteFooterOwnProps = {
  siteName: string;
  siteDescription?: string | null;
  logoUrl?: string | null;
  logoAlt?: string;
  navLinks?: FooterLink[];
  socialLinks?: SocialLink[];
  bottom?: { year?: number; version?: string; repoUrl?: string };
  extraNavSlot?: React.ReactNode;
  /**
   * Body-only footer for CatalogBrowseLayout fusion: no top primary rule / mt.
   * Parent dock owns the chrome border.
   */
  embedded?: boolean;
};

export type SiteFooterProps = SiteFooterOwnProps;
