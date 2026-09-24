import type * as React from "react";
import type { BoxProps } from "../../../../generic/atoms/layout/Box/Box.type.js";
import type { AnchorProps } from "../../../../generic/atoms/actions/Anchor/Anchor.type.js";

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
  className?: string;
  classes?: { root?: string };
  slots?: { root?: React.ElementType; link?: React.ElementType };
  slotProps?: { root?: BoxProps; link?: AnchorProps };
};

export type SiteFooterProps = SiteFooterOwnProps;
