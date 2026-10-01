"use client";

import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Image } from "../../../atoms/media/Image/Image.js";
import { Breadcrumbs } from "../../navigation/Breadcrumbs/Breadcrumbs.js";
import { StickyChrome } from "../StickyChrome/StickyChrome.js";
import { FilterPanelControl } from "../../forms/FilterPanelControl/FilterPanelControl.js";
import { PaginationDock } from "../../navigation/PaginationDock/PaginationDock.js";
import { PageFrame } from "../../../organisms/layout/PageFrame/PageFrame.js";
import type { CatalogBrowseLayoutProps } from "./CatalogBrowseLayout.type.js";
import {
  PAGE_FRAME_DEFAULT_STICKY_TOP,
  normalizeCatalogBreadcrumbs,
} from "./CatalogBrowseLayout.type.js";

/**
 * Catalog list framing: StickyChrome + optional filters/sort/view + PaginationDock.
 * Thin sealed composition over PageFrame primitives (prefer those for new layouts).
 */
export function CatalogBrowseLayout({
  breadcrumbs,
  title,
  titleAppearance = "brand",
  brandIdentity,
  toolbar,
  search,
  filters,
  sort,
  view,
  summary,
  pagination,
  filtersOpen,
  defaultFiltersOpen = false,
  onFiltersOpenChange,
  filtersLabel,
  filtersBadge,
  stickyTop = PAGE_FRAME_DEFAULT_STICKY_TOP,
  elevation = true,
  children,
  closeFiltersLabel = "Close",
  breadcrumbAriaLabel = "Breadcrumb",
}: CatalogBrowseLayoutProps) {
  const label = filtersLabel ?? "Filters";
  const hasFilters = filters != null;
  const hasSort = sort != null;
  const hasView = view != null;
  const trail = normalizeCatalogBreadcrumbs(breadcrumbs);
  const hasTrail = trail.length > 0;
  const brandCaption =
    brandIdentity?.description?.trim() || brandIdentity?.url?.trim() || null;
  const hasDockChrome =
    hasTrail ||
    title != null ||
    summary != null ||
    hasFilters ||
    hasSort ||
    hasView ||
    brandIdentity != null ||
    toolbar != null ||
    search != null;

  const leading =
    brandIdentity != null || hasTrail || title != null ? (
      <>
        {brandIdentity?.logoUrl ? (
          <Box shrink={0}>
            <Image
              src={brandIdentity.logoUrl}
              alt=""
              fit="contain"
              boxHeight="sm"
              boxWidth="auto"
              reveal={false}
            />
          </Box>
        ) : null}
        <Box
          minWidthZero
          grow
          overflow="hidden"
          title={brandCaption ?? undefined}
        >
          {hasTrail ? (
            <Breadcrumbs items={trail} ariaLabel={breadcrumbAriaLabel} />
          ) : title != null ? (
            <Box
              minWidthZero
              maxWidth="full"
              nowrap
              scrollbarNone
              overflow="xAuto"
            >
              <Text
                component="span"
                variant="brandWordmarkCompact"
                weight="bold"
                display="block"
                truncate
                leading="none"
                textTransform="uppercase"
              >
                {title}
              </Text>
            </Box>
          ) : null}
        </Box>
      </>
    ) : null;

  const actions = (
    <>
      {summary ? (
        <Text
          component="span"
          variant="micro"
          weight="bold"
          visibleFrom="sm"
          ml="sm"
          mr="sm"
          mb="none"
          opacity="muted"
        >
          {summary}
        </Text>
      ) : null}
      {hasFilters ? (
        <FilterPanelControl
          label={label}
          closeLabel={closeFiltersLabel}
          badge={filtersBadge}
          open={filtersOpen}
          defaultOpen={defaultFiltersOpen}
          onOpenChange={onFiltersOpenChange}
          elevation={elevation}
        >
          {filters}
        </FilterPanelControl>
      ) : null}
      {hasSort ? sort : null}
      {hasView ? view : null}
    </>
  );

  const hasActions =
    summary != null || hasFilters || hasSort || hasView;

  return (
    <PageFrame
      title={title}
      titleAppearance={titleAppearance}
      chrome={
        hasDockChrome ? (
          <StickyChrome
            stickyTop={stickyTop}
            leading={leading}
            actions={hasActions ? actions : null}
            toolbar={toolbar}
            search={search}
          />
        ) : null
      }
      pagination={
        pagination != null ? (
          <PaginationDock>{pagination}</PaginationDock>
        ) : null
      }
    >
      {children}
    </PageFrame>
  );
}
