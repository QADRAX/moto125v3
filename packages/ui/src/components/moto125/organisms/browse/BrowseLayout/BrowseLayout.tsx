"use client";

import * as React from "react";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { HomeIcon } from "../../../../shared/atoms/icons/HomeIcon.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { Breadcrumbs } from "../../../../shared/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { StickyDock } from "../../../../shared/molecules/layout/StickyDock/StickyDock.js";
import { FilterMenu } from "../../../../shared/molecules/forms/FilterMenu/FilterMenu.js";
import { PaginationDock } from "../../../../shared/molecules/navigation/PaginationDock/PaginationDock.js";
import { PageFrame } from "../../../../shared/molecules/layout/PageFrame/PageFrame.js";
import { ExclusiveOpenProvider } from "../../../../../hooks/useExclusiveOpen.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { usePastSentinel } from "../../../../../hooks/usePastSentinel.js";
import { useBrowseChrome } from "../BrowseChrome/BrowseChrome.hooks.js";
import {
  MOTO125_BROWSE_STICKY_TOP,
  normalizeCatalogBreadcrumbs,
  EMPTY_SENTINEL_REF,
} from "./BrowseLayout.constants.js";
import type { BrowseLayoutProps } from "./BrowseLayout.type.js";

/**
 * moto125 sealed browse layout: PageFrame + StickyDock + outline/scope/filters/sort/view/group.
 * When {@link BrowseChromeProvider} is present (SiteLayout), docks render in the
 * site chrome layer so they can fade in/out across navigations.
 */
export function BrowseLayout({
  breadcrumbs,
  title,
  titleAppearance = "brand",
  titleHeading = true,
  banner,
  brandIdentity,
  toolbar,
  search,
  filters,
  group,
  scope,
  outline,
  sort,
  view,
  summary,
  pagination,
  bottom,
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
  const browseChrome = useBrowseChrome();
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
  const hasOutline = outline != null;
  const hasSort = sort != null;
  const hasView = view != null;
  const hasBottom = bottom != null;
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
    hasOutline ||
    hasSort ||
    hasView ||
    hasBottom ||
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
                grow: true as const,
                shrink: 1 as const,
                maxWidth: "full" as const,
              }
            : { grow: true as const, maxWidth: "full" as const })}
        >
          {hasTrail ? (
            <Breadcrumbs
              items={[
                {
                  label: m.nav.home,
                  href: "/",
                  icon: <HomeIcon size={16} />,
                },
                ...trail,
              ]}
              ariaLabel={crumbAria}
            />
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
      {hasOutline ? outline : null}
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

  const hasActions =
    hasFilters || hasGroup || hasScope || hasOutline || hasSort || hasView;
  const hasPaginationDock =
    !hasBottom && (summary != null || pagination != null);
  const dockVisible = revealPast ? pastSentinel : true;
  const placement = revealPast ? ("overlay" as const) : ("sticky" as const);

  const contentKey = [
    hasTrail ? trail.map((t) => `${t.label}:${t.href ?? ""}`).join(">") : "",
    title != null ? "title" : "",
    hasOutline ? "outline" : "",
    hasScope ? "scope" : "",
    hasFilters ? "filters" : "",
    hasSort ? "sort" : "",
    hasView ? "view" : "",
    hasGroup ? "group" : "",
    brandIdentity?.logoUrl ?? "",
    toolbar != null ? "toolbar" : "",
    search != null ? "search" : "",
    hasBottom ? "action-dock" : "",
    hasPaginationDock ? "pager" : "",
    placement,
  ].join("|");

  const register = browseChrome?.register;
  const retain = browseChrome?.retain;
  const release = browseChrome?.release;
  const [handedOff, setHandedOff] = React.useState(false);

  // Ownership is ref-counted so browse → browse does not tear down chrome
  // when the previous page’s release races the next page’s retain.
  React.useLayoutEffect(() => {
    if (!retain || !release || !hasDockChrome) return;
    retain();
    return () => {
      release();
    };
  }, [retain, release, hasDockChrome]);

  // Outlet state lives in an external store, so register() does not re-render
  // BrowseLayout — safe to push chrome on every commit.
  React.useLayoutEffect(() => {
    if (!register || !hasDockChrome) {
      setHandedOff(false);
      return;
    }
    register({
      contentKey,
      stickyTop: top,
      placement,
      visible: dockVisible,
      leading,
      actions: hasActions ? actions : undefined,
      toolbar,
      search,
      summary: hasBottom ? undefined : summary,
      pagination: hasBottom ? undefined : pagination,
      bottom: hasBottom ? bottom : undefined,
    });
    setHandedOff(true);
  });

  // After handoff, site outlets own the docks (keeps SSR first paint local).
  const useSiteChrome = Boolean(register && handedOff && hasDockChrome);

  const localBottom =
    hasBottom && !useSiteChrome && bottom != null
      ? React.cloneElement(bottom, {
          visible: true,
          contentVisible: true,
        })
      : null;

  return (
    <PageFrame
      title={titleHeading ? title : undefined}
      titleAppearance={titleAppearance}
      banner={banner}
      flush={revealPast}
      chrome={
        hasDockChrome && !useSiteChrome ? (
          <StickyDock
            stickyTop={top}
            leading={leading}
            actions={hasActions ? actions : null}
            toolbar={toolbar}
            search={search}
            placement={placement}
            visible={dockVisible}
          />
        ) : null
      }
      pagination={
        localBottom != null ? (
          localBottom
        ) : hasPaginationDock && !useSiteChrome ? (
          <PaginationDock summary={summary}>{pagination}</PaginationDock>
        ) : null
      }
    >
      {children}
    </PageFrame>
  );
}
