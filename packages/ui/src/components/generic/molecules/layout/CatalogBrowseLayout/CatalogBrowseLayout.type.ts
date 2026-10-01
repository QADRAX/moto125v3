import type * as React from "react";
import type { BreadcrumbItem } from "../../navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { CatalogViewOption } from "../../../../../utils/catalog/viewOptions.js";

export type CatalogBrowseBrandIdentity = {
  logoUrl?: string | null;
  /** One-line caption (description or URL), truncated in the dock. */
  description?: string | null;
  url?: string | null;
};

export type CatalogBrowseSortOption = {
  value: string;
  label: string;
  /** Optional arrow hint for asc/desc options. */
  direction?: "asc" | "desc" | "neutral";
};

export type CatalogBrowseSortConfig = {
  value: string;
  options: CatalogBrowseSortOption[];
  onChange: (value: string) => void;
  /** Value treated as “no custom sort” (icon inactive). Defaults to first option. */
  defaultValue?: string;
};

/** @deprecated Prefer CatalogBrowseViewConfig / CatalogViewMode from catalog utils. */
export type CatalogViewMode = "grid" | "list" | "grid-2" | "grid-3" | "grid-4";

export type CatalogBrowseViewSecondary = {
  value: string;
  options: CatalogViewOption[];
  onChange: (value: string) => void;
  defaultValue?: string;
  sectionLabel?: string;
};

export type CatalogBrowseViewConfig = {
  value: string;
  options: CatalogViewOption[];
  onChange: (value: string) => void;
  defaultValue?: string;
  /** e.g. brand grouping — rendered under a section divider. */
  secondary?: CatalogBrowseViewSecondary;
};

/** Where the trail/actions chrome sticks. */
export type CatalogBrowseChromePlacement = "bottom" | "top";

export type CatalogBrowseLayoutProps = {
  breadcrumbs?: BreadcrumbItem[];
  /** Page title — rendered as sr-only h1; trail last crumb is the visible title. */
  title?: React.ReactNode;
  titleAppearance?: "brand" | "page";
  /** Optional brand chrome in the dock (logo + one-line info). */
  brandIdentity?: CatalogBrowseBrandIdentity;
  /** Optional row (e.g. search tabs) in the chrome strip. */
  toolbar?: React.ReactNode;
  /** Search control in the chrome strip (buscar page only). */
  search?: React.ReactNode;
  /** Facet controls rendered in the collapsible overlay panel. */
  filters?: React.ReactNode;
  /** Sort control in the chrome strip (e.g. moto125 `SortMenu`). */
  sort?: React.ReactNode;
  /** Display control in the chrome strip (e.g. moto125 `ViewMenu`). */
  view?: React.ReactNode;
  summary?: React.ReactNode;
  filtersOpen?: boolean;
  defaultFiltersOpen?: boolean;
  onFiltersOpenChange?: (open: boolean) => void;
  filtersLabel?: string;
  filtersBadge?: number;
  /**
   * Sticky chrome placement.
   * - `top` (default): under the site header, no border, white→transparent fade, menus open down.
   * - `bottom`: dock above the footer, primary top rule, menus open up.
   */
  chromePlacement?: CatalogBrowseChromePlacement;
  /** CSS `bottom` when sticky (bottom placement only; default `0`). */
  stickyBottom?: string;
  /** CSS `top` when sticky (top placement; default under header offset). */
  stickyTop?: string;
  elevation?: boolean;
  children?: React.ReactNode;
  /**
   * Sticky bottom pagination dock (articles / search).
   * Pinned while browsing; unpins when the end sentinel enters the viewport.
   */
  pagination?: React.ReactNode;
  /** Labels for dock chrome (pass from moto125). */
  sortLabel?: string;
  viewLabel?: string;
  viewLayoutSectionLabel?: string;
  /** Close filters panel aria-label. */
  closeFiltersLabel?: string;
  /** Breadcrumbs nav aria-label. */
  breadcrumbAriaLabel?: string;
  /**
   * Optional footer fusion (bottom chrome). Pass from SiteLayout / moto125 —
   * generic does not read SiteLayoutChrome Context.
   */
  fusedFooter?: React.ReactNode;
  onClaimFooter?: () => void;
  onReleaseFooter?: () => void;
};

/** Chrome bar height — matches header bar (`height="lg"` / h-14). */
export const CATALOG_BROWSE_DOCK_HEIGHT_PX = 56;

/** Bottom pagination dock height (bar + bottom breathing room). */
export const CATALOG_BROWSE_PAGINATION_HEIGHT_PX = 56;

/** Bottom dock footprint including the 3px primary rule (same as AppHeader). */
export const CATALOG_BROWSE_DOCK_OFFSET = "calc(3.5rem + 3px)" as const;

/** Spacer when pagination dock is fixed. */
export const CATALOG_BROWSE_PAGINATION_OFFSET = "3.5rem" as const;

/** Default sticky top under SiteHeader. */
export const CATALOG_BROWSE_HEADER_OFFSET =
  "var(--moto125-header-offset, 3.5rem)" as const;

/** @deprecated Use scroll-margin-bottom with {@link CATALOG_BROWSE_DOCK_HEIGHT_PX}. */
export const CATALOG_BROWSE_SCROLL_MARGIN_PX = CATALOG_BROWSE_DOCK_HEIGHT_PX;

const HOME_LABELS = new Set(["inicio", "home", "inicio / home"]);

/** Drop home/Inicio crumbs — site logo covers that hop. */
export function normalizeCatalogBreadcrumbs(
  items?: BreadcrumbItem[] | null,
): BreadcrumbItem[] {
  if (!items?.length) return [];
  return items.filter((item) => {
    const label = String(item.label ?? "")
      .trim()
      .toLowerCase();
    return label.length > 0 && !HOME_LABELS.has(label);
  });
}
