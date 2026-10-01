import type * as React from "react";
import type { UiLinkComponent } from "../../../../../types/link.js";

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
   * Body-only footer for embedded chrome (no top primary rule / mt).
   * Parent dock owns the chrome border.
   */
  embedded?: boolean;
  /** Host link component for internal nav (default `<a>`). */
  Link?: UiLinkComponent;
};

export type SiteFooterProps = SiteFooterOwnProps;
