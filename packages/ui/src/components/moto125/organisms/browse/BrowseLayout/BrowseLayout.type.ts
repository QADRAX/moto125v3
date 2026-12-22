import type * as React from "react";
import type { BreadcrumbItem } from "../../../../shared/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

export type BrowseBrandIdentity = {
  logoUrl?: string | null;
  /** Tooltip caption (description or URL). */
  description?: string | null;
  url?: string | null;
};

/** @deprecated Use {@link BrowseBrandIdentity}. */
export type CatalogBrowseBrandIdentity = BrowseBrandIdentity;

export type BrowseLayoutProps = {
  /** Trail after the home page, which always goes first. */
  breadcrumbs?: BreadcrumbItem[];
  /** Page title — rendered as sr-only h1; trail last crumb is the visible title. */
  title?: React.ReactNode;
  titleAppearance?: "brand" | "page";
  /**
   * Render `title` as the page h1. Turn off when the page shows its own h1
   * (an article hero): a page should have exactly one.
   */
  titleHeading?: boolean;
  /** Full-width block between the dock and the page body. */
  banner?: React.ReactNode;
  /** Optional brand chrome in the dock (logo + tooltip). */
  brandIdentity?: BrowseBrandIdentity;
  toolbar?: React.ReactNode;
  search?: React.ReactNode;
  filters?: React.ReactNode;
  /**
   * Optional grouping control (e.g. brand detail flat vs by type).
   * Rendered as the rightmost dock action.
   */
  group?: React.ReactNode;
  /** Optional scope switcher (e.g. article type menu). */
  scope?: React.ReactNode;
  /** Optional in-page outline / TOC control (e.g. article detail). */
  outline?: React.ReactNode;
  sort?: React.ReactNode;
  view?: React.ReactNode;
  /** Result / page summary — rendered in the bottom PaginationDock (left). */
  summary?: React.ReactNode;
  /**
   * Sticky bottom ActionDock content (e.g. article watch dock).
   * When set, replaces PaginationDock on this page. Prefer an element that
   * accepts `visible` / `contentVisible` (cloned by site chrome).
   */
  bottom?: React.ReactElement<{
    visible?: boolean;
    contentVisible?: boolean;
  }> | null;
  filtersOpen?: boolean;
  defaultFiltersOpen?: boolean;
  onFiltersOpenChange?: (open: boolean) => void;
  filtersLabel?: string;
  filtersBadge?: number;
  stickyTop?: string;
  /**
   * How the sticky dock enters view.
   * - `always` (default): in-flow sticky chrome.
   * - `past-sentinel`: fixed overlay that slides in after `dockRevealSentinelRef` leaves the viewport.
   */
  dockReveal?: "always" | "past-sentinel";
  /** Element watched when `dockReveal="past-sentinel"` (e.g. article hero). */
  dockRevealSentinelRef?: React.RefObject<Element | null>;
  elevation?: boolean;
  children?: React.ReactNode;
  pagination?: React.ReactNode;
  closeFiltersLabel?: string;
  breadcrumbAriaLabel?: string;
};

/** @deprecated Use {@link BrowseLayoutProps}. */
export type CatalogBrowseLayoutProps = BrowseLayoutProps;

export type {
  CatalogBrowseSortConfig,
  CatalogBrowseSortOption,
} from "../../../../../utils/catalog/browseChrome.js";
