import type * as React from "react";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";

export type BrowseBrandIdentity = {
  logoUrl?: string | null;
  /** Tooltip caption (description or URL). */
  description?: string | null;
  url?: string | null;
};

/** @deprecated Use {@link BrowseBrandIdentity}. */
export type CatalogBrowseBrandIdentity = BrowseBrandIdentity;

export type BrowseLayoutProps = {
  breadcrumbs?: BreadcrumbItem[];
  /** Page title — rendered as sr-only h1; trail last crumb is the visible title. */
  title?: React.ReactNode;
  titleAppearance?: "brand" | "page";
  /** Optional brand chrome in the dock (logo + tooltip). */
  brandIdentity?: BrowseBrandIdentity;
  toolbar?: React.ReactNode;
  search?: React.ReactNode;
  filters?: React.ReactNode;
  sort?: React.ReactNode;
  view?: React.ReactNode;
  summary?: React.ReactNode;
  filtersOpen?: boolean;
  defaultFiltersOpen?: boolean;
  onFiltersOpenChange?: (open: boolean) => void;
  filtersLabel?: string;
  filtersBadge?: number;
  stickyTop?: string;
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
  CatalogBrowseViewConfig,
  CatalogBrowseViewSecondary,
  CatalogViewMode,
} from "../../../../../utils/catalog/browseChrome.js";

export {
  PAGE_FRAME_CHROME_HEIGHT_PX,
  PAGE_FRAME_DEFAULT_STICKY_TOP,
  PAGINATION_DOCK_HEIGHT_PX,
  PAGINATION_DOCK_OFFSET,
} from "../../../../generic/molecules/layout/PageFrame/PageFrame.constants.js";

export { normalizeCatalogBreadcrumbs } from "../../../../../utils/catalog/breadcrumbs.js";

/** Product sticky top under SiteHeader. */
export const MOTO125_BROWSE_STICKY_TOP =
  "var(--moto125-header-offset, 3.5rem)" as const;
