import type * as React from "react";
import type { NavMenuItem } from "../../../../../moto125/nav/navModel.js";
import type { SearchArticlesFn } from "../../search/ArticleSearchDialog/ArticleSearchDialog.type.js";
import type { SiteFooterProps } from "../../../molecules/site/SiteFooter/SiteFooter.type.js";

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
  /** Forwarded to {@link SiteFooter} `extraNavSlot` (e.g. reset-consent control). */
  footerExtraNavSlot?: SiteFooterProps["extraNavSlot"];
  /** Opens the full results page. */
  onSearch?: (query: string) => void;
  /** Live results for the search dialog. */
  searchArticles?: SearchArticlesFn;
  showSearch?: boolean;
  stickyHeader?: boolean;
};

export type SiteLayoutProps = SiteLayoutOwnProps;
