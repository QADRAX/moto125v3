"use client";

import { CatalogBrowseLayout as GenericCatalogBrowseLayout } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.js";
import type { CatalogBrowseLayoutProps } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

export type {
  CatalogBrowseLayoutProps,
  CatalogBrowseBrandIdentity,
  CatalogBrowseSortConfig,
  CatalogBrowseViewConfig,
} from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

export {
  CATALOG_BROWSE_DOCK_HEIGHT_PX,
  CATALOG_BROWSE_PAGINATION_HEIGHT_PX,
  CATALOG_BROWSE_DOCK_OFFSET,
  CATALOG_BROWSE_PAGINATION_OFFSET,
  CATALOG_BROWSE_HEADER_OFFSET,
  PAGE_FRAME_DEFAULT_STICKY_TOP,
  normalizeCatalogBreadcrumbs,
} from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

/** Product sticky top under SiteHeader. */
export const MOTO125_BROWSE_STICKY_TOP =
  "var(--moto125-header-offset, 3.5rem)" as const;

/**
 * moto125 binder: injects messages + product sticky offset into generic CatalogBrowseLayout.
 */
export function CatalogBrowseLayout({
  filtersLabel,
  closeFiltersLabel,
  breadcrumbAriaLabel,
  stickyTop,
  ...rest
}: CatalogBrowseLayoutProps) {
  const m = useUiMessages();

  return (
    <GenericCatalogBrowseLayout
      {...rest}
      filtersLabel={filtersLabel ?? m.catalog.filtersToggle}
      closeFiltersLabel={closeFiltersLabel ?? m.common.close}
      breadcrumbAriaLabel={breadcrumbAriaLabel ?? m.nav.breadcrumbAria}
      stickyTop={stickyTop ?? MOTO125_BROWSE_STICKY_TOP}
    />
  );
}
