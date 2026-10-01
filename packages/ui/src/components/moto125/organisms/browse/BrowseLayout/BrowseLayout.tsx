"use client";

import type * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { StickyDock } from "../../../../generic/molecules/layout/StickyDock/StickyDock.js";
import { FilterMenu } from "../../../../generic/molecules/forms/FilterMenu/FilterMenu.js";
import { PaginationDock } from "../../../../generic/molecules/navigation/PaginationDock/PaginationDock.js";
import { PageFrame } from "../../../../generic/molecules/layout/PageFrame/PageFrame.js";
import { ExclusiveOpenProvider } from "../../../../../hooks/useExclusiveOpen.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { usePastSentinel } from "../../../../../hooks/usePastSentinel.js";
import {
  MOTO125_BROWSE_STICKY_TOP,
  normalizeCatalogBreadcrumbs,
} from "./BrowseLayout.constants.js";
import type { BrowseLayoutProps } from "./BrowseLayout.type.js";

const EMPTY_SENTINEL_REF: React.RefObject<Element | null> = { current: null };

/**
 * moto125 sealed browse layout: PageFrame + StickyDock + scope/filters/sort/view/group.
 * Summary lives in the bottom PaginationDock (left), not the top chrome.
 */
export function BrowseLayout({
  breadcrumbs,
  title,
  titleAppearance = "brand",
  brandIdentity,
  toolbar,
  search,
  filters,
  group,
  scope,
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
  dockReveal = "always",
  dockRevealSentinelRef,
  elevation: _elevation = true,
  children,
  closeFiltersLabel: _closeFiltersLabel,
  breadcrumbAriaLabel,
}: BrowseLayoutProps) {
  const m = useUiMessages();
  const label = filtersLabel ?? m.catalog.filtersToggle;
  const crumbAria = breadcrumbAriaLabel ?? m.nav.breadcrumbAria;
  const top = stickyTop ?? MOTO125_BROWSE_STICKY_TOP;
  const revealPast = dockReveal === "past-sentinel";
  const { past: pastSentinel } = usePastSentinel(
    dockRevealSentinelRef ?? EMPTY_SENTINEL_REF,
    { enabled: revealPast && dockRevealSentinelRef != null },
  );

  const hasFilters = filters != null;
  const hasGroup = group != null;
  const hasScope = scope != null;
  const hasSort = sort != null;
  const hasView = view != null;
  const trail = normalizeCatalogBreadcrumbs(breadcrumbs);
  const hasTrail = trail.length > 0;
  const brandCaption =
    brandIdentity?.description?.trim() || brandIdentity?.url?.trim() || null;
  const hasDockChrome =
    hasTrail ||
    title != null ||
    hasFilters ||
    hasGroup ||
    hasScope ||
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
          overflow="hidden"
          title={brandCaption ?? undefined}
          {...(hasTrail
            ? {
                // Fill the leading rail (capped at 50% by StickyDock).
                grow: true as const,
                shrink: 1 as const,
                maxWidth: "full" as const,
              }
            : { grow: true as const, maxWidth: "full" as const })}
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
    <ExclusiveOpenProvider
      defaultActiveId={defaultFiltersOpen ? "filters" : null}
    >
      {hasScope ? scope : null}
      {hasFilters ? (
        <FilterMenu
          label={label}
          badge={filtersBadge}
          open={filtersOpen}
          defaultOpen={defaultFiltersOpen}
          onOpenChange={onFiltersOpenChange}
        >
          {filters}
        </FilterMenu>
      ) : null}
      {hasSort ? sort : null}
      {hasView ? view : null}
      {hasGroup ? group : null}
    </ExclusiveOpenProvider>
  );

  const hasActions = hasFilters || hasGroup || hasScope || hasSort || hasView;
  const hasPaginationDock = summary != null || pagination != null;

  return (
    <PageFrame
      title={title}
      titleAppearance={titleAppearance}
      slotProps={
        revealPast ? { content: { variant: "flush" } } : undefined
      }
      chrome={
        hasDockChrome ? (
          <StickyDock
            stickyTop={top}
            leading={leading}
            actions={hasActions ? actions : null}
            toolbar={toolbar}
            search={search}
            placement={revealPast ? "overlay" : "sticky"}
            visible={revealPast ? pastSentinel : true}
          />
        ) : null
      }
      pagination={
        hasPaginationDock ? (
          <PaginationDock summary={summary}>{pagination}</PaginationDock>
        ) : null
      }
    >
      {children}
    </PageFrame>
  );
}
