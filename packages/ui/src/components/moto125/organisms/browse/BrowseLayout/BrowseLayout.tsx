"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { StickyChrome } from "../../../../generic/molecules/layout/StickyChrome/StickyChrome.js";
import { FilterPanelControl } from "../../../../generic/molecules/forms/FilterPanelControl/FilterPanelControl.js";
import { PaginationDock } from "../../../../generic/molecules/navigation/PaginationDock/PaginationDock.js";
import { PageFrame } from "../../../../generic/molecules/layout/PageFrame/PageFrame.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import {
  MOTO125_BROWSE_STICKY_TOP,
  normalizeCatalogBreadcrumbs,
} from "./BrowseLayout.constants.js";
import type { BrowseLayoutProps } from "./BrowseLayout.type.js";

/**
 * moto125 sealed browse chrome: PageFrame + StickyChrome + filters/sort/view.
 */
export function BrowseLayout({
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
  stickyTop,
  elevation = true,
  children,
  closeFiltersLabel,
  breadcrumbAriaLabel,
}: BrowseLayoutProps) {
  const m = useUiMessages();
  const label = filtersLabel ?? m.catalog.filtersToggle;
  const closeLabel = closeFiltersLabel ?? m.common.close;
  const crumbAria = breadcrumbAriaLabel ?? m.nav.breadcrumbAria;
  const top = stickyTop ?? MOTO125_BROWSE_STICKY_TOP;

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
            <Breadcrumbs items={trail} ariaLabel={crumbAria} />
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
          closeLabel={closeLabel}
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

  const hasActions = summary != null || hasFilters || hasSort || hasView;

  return (
    <PageFrame
      title={title}
      titleAppearance={titleAppearance}
      chrome={
        hasDockChrome ? (
          <StickyChrome
            stickyTop={top}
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
