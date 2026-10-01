import type * as React from "react";
import type { BreadcrumbItem } from "../../navigation/Breadcrumbs/Breadcrumbs.type.js";

export type CatalogBrowseBrandIdentity = {
  logoUrl?: string | null;
  /** Tooltip caption (description or URL). */
  description?: string | null;
  url?: string | null;
};

export type CatalogBrowseLayoutProps = {
  breadcrumbs?: BreadcrumbItem[];
  /** Page title — rendered as sr-only h1; trail last crumb is the visible title. */
  title?: React.ReactNode;
  titleAppearance?: "brand" | "page";
  /** Optional brand chrome in the dock (logo + tooltip). */
  brandIdentity?: CatalogBrowseBrandIdentity;
  /** Optional row (e.g. search tabs) in the chrome strip. */
  toolbar?: React.ReactNode;
  /** Search control in the chrome strip. */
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
  /** CSS `top` when sticky (default under a typical header). */
  stickyTop?: string;
  elevation?: boolean;
  children?: React.ReactNode;
  /** Sticky bottom pagination dock. */
  pagination?: React.ReactNode;
  /** Close filters panel aria-label. */
  closeFiltersLabel?: string;
  /** Breadcrumbs nav aria-label. */
  breadcrumbAriaLabel?: string;
};

export type {
  CatalogBrowseSortConfig,
  CatalogBrowseSortOption,
  CatalogBrowseViewConfig,
  CatalogBrowseViewSecondary,
  CatalogViewMode,
} from "../../../../../utils/catalog/browseChrome.js";

export {
  CATALOG_BROWSE_SCROLL_MARGIN_PX,
  CATALOG_BROWSE_DOCK_HEIGHT_PX,
  CATALOG_BROWSE_DOCK_OFFSET,
  CATALOG_BROWSE_HEADER_OFFSET,
  CATALOG_BROWSE_PAGINATION_HEIGHT_PX,
  CATALOG_BROWSE_PAGINATION_OFFSET,
  PAGE_FRAME_CHROME_HEIGHT_PX,
  PAGE_FRAME_DEFAULT_STICKY_TOP,
  PAGINATION_DOCK_HEIGHT_PX,
  PAGINATION_DOCK_OFFSET,
} from "../../../organisms/layout/PageFrame/PageFrame.constants.js";

export { normalizeCatalogBreadcrumbs } from "../../../../../utils/catalog/breadcrumbs.js";
