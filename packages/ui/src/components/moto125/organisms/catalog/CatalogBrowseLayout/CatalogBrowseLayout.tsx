"use client";

import * as React from "react";
import { CatalogBrowseLayout as GenericCatalogBrowseLayout } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.js";
import type { CatalogBrowseLayoutProps } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSiteLayoutChrome } from "../../../../../contexts/SiteLayoutChrome/SiteLayoutChrome.js";

export type {
  CatalogBrowseLayoutProps,
  CatalogBrowseBrandIdentity,
  CatalogBrowseSortConfig,
  CatalogBrowseViewConfig,
  CatalogBrowseChromePlacement,
} from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

export {
  CATALOG_BROWSE_DOCK_HEIGHT_PX,
  CATALOG_BROWSE_PAGINATION_HEIGHT_PX,
  CATALOG_BROWSE_DOCK_OFFSET,
  CATALOG_BROWSE_PAGINATION_OFFSET,
  CATALOG_BROWSE_HEADER_OFFSET,
  normalizeCatalogBreadcrumbs,
} from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

/**
 * moto125 binder: injects messages + SiteLayoutChrome into generic CatalogBrowseLayout.
 */
export function CatalogBrowseLayout({
  filtersLabel,
  sortLabel,
  viewLabel,
  viewLayoutSectionLabel,
  closeFiltersLabel,
  breadcrumbAriaLabel,
  fusedFooter: fusedFooterProp,
  onClaimFooter: onClaimFooterProp,
  onReleaseFooter: onReleaseFooterProp,
  ...rest
}: CatalogBrowseLayoutProps) {
  const m = useUiMessages();
  const chrome = useSiteLayoutChrome();

  return (
    <GenericCatalogBrowseLayout
      {...rest}
      filtersLabel={filtersLabel ?? m.catalog.filtersToggle}
      sortLabel={sortLabel ?? m.catalog.sortToggle}
      viewLabel={viewLabel ?? m.catalog.viewToggle}
      viewLayoutSectionLabel={
        viewLayoutSectionLabel ?? m.catalog.viewLayoutSection
      }
      closeFiltersLabel={closeFiltersLabel ?? m.common.close}
      breadcrumbAriaLabel={breadcrumbAriaLabel ?? m.nav.breadcrumbAria}
      fusedFooter={fusedFooterProp ?? chrome?.footer ?? null}
      onClaimFooter={onClaimFooterProp ?? chrome?.claimFooter}
      onReleaseFooter={onReleaseFooterProp ?? chrome?.releaseFooter}
    />
  );
}
