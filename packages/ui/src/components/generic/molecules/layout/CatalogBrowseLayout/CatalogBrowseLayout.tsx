"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSiteLayoutChrome } from "../../../../../contexts/SiteLayoutChrome/SiteLayoutChrome.js";
import { cn } from "../../../../../utils/cn.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Image } from "../../../atoms/media/Image/Image.js";
import { FilterIcon } from "../../../atoms/icons/FilterIcon.js";
import { CloseIcon } from "../../../atoms/icons/CloseIcon.js";
import { Breadcrumbs } from "../../navigation/Breadcrumbs/Breadcrumbs.js";
import { breadcrumbsNavClassName } from "../../navigation/Breadcrumbs/Breadcrumbs.styles.js";
import { CatalogSortMenu } from "../../forms/CatalogSortMenu/CatalogSortMenu.js";
import { CatalogViewMenu } from "../../forms/CatalogViewMenu/CatalogViewMenu.js";
import type { CatalogBrowseLayoutProps } from "./CatalogBrowseLayout.type.js";
import {
  CATALOG_BROWSE_DOCK_OFFSET,
  CATALOG_BROWSE_HEADER_OFFSET,
  CATALOG_BROWSE_PAGINATION_OFFSET,
  normalizeCatalogBreadcrumbs,
} from "./CatalogBrowseLayout.type.js";

const DOCK_ICON_SIZE = 18;

/**
 * Catalog list framing with sticky trail/actions chrome.
 * - `chromePlacement="top"` (default): under SiteHeader, no border, white→transparent fade.
 * - `chromePlacement="bottom"`: dock fused with SiteFooter (primary rule).
 * - Optional `pagination`: fixed bottom dock with fade; unpins near page end / footer.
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
  filtersOpen: filtersOpenControlled,
  defaultFiltersOpen = false,
  onFiltersOpenChange,
  filtersLabel,
  filtersBadge,
  chromePlacement = "top",
  stickyBottom = "0",
  stickyTop = CATALOG_BROWSE_HEADER_OFFSET,
  elevation = true,
  children,
  className,
}: CatalogBrowseLayoutProps) {
  const m = useUiMessages();
  const chrome = useSiteLayoutChrome();
  const claimFooter = chrome?.claimFooter;
  const releaseFooter = chrome?.releaseFooter;
  const fusedFooter = chrome?.footer ?? null;
  const isTop = chromePlacement === "top";
  const fuseFooter = !isTop && fusedFooter != null;
  const label = filtersLabel ?? m.catalog.filtersToggle;
  const [internalOpen, setInternalOpen] = React.useState(defaultFiltersOpen);
  const controlled = filtersOpenControlled !== undefined;
  const open = controlled ? filtersOpenControlled : internalOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!controlled) setInternalOpen(next);
      onFiltersOpenChange?.(next);
    },
    [controlled, onFiltersOpenChange],
  );

  const dockRef = React.useRef<HTMLDivElement>(null);
  const paginationEndRef = React.useRef<HTMLDivElement>(null);
  const panelId = React.useId();
  const hasFilters = filters != null;
  const hasSort = sort != null && sort.options.length > 0;
  const hasView = view != null && view.options.length > 0;
  const hasPagination = pagination != null;
  const [paginationPinned, setPaginationPinned] = React.useState(true);
  const badge = filtersBadge ?? 0;
  const trail = normalizeCatalogBreadcrumbs(breadcrumbs);
  const hasTrail = trail.length > 0;
  const brandCaption =
    brandIdentity?.description?.trim() ||
    brandIdentity?.url?.trim() ||
    null;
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

  React.useEffect(() => {
    if (!fuseFooter || !claimFooter || !releaseFooter) return;
    claimFooter();
    return () => releaseFooter();
  }, [fuseFooter, claimFooter, releaseFooter]);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!dockRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  React.useEffect(() => {
    if (!hasPagination) return;
    const end = paginationEndRef.current;
    if (!end) return;
    if (typeof IntersectionObserver === "undefined") {
      setPaginationPinned(false);
      return;
    }

    const footerEl =
      typeof document !== "undefined"
        ? (document.querySelector(
            "[data-site-layout-footer], [data-catalog-browse-footer], footer",
          ) as HTMLElement | null)
        : null;

    let endVisible = false;
    let footerVisible = false;
    const sync = () => {
      setPaginationPinned(!(endVisible || footerVisible));
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === end) endVisible = entry.isIntersecting;
          else if (footerEl && entry.target === footerEl) {
            footerVisible = entry.isIntersecting;
          }
        }
        sync();
      },
      { root: null, threshold: 0 },
    );

    io.observe(end);
    if (footerEl) io.observe(footerEl);
    return () => io.disconnect();
  }, [hasPagination]);

  const chromeStrip = hasDockChrome ? (
      <div
        ref={dockRef}
        className={cn(
          "sticky z-40 w-full rounded-none",
          isTop
            ? null
            : cn(
                "border-t-[3px] border-[var(--color-primary)] bg-white",
                elevation ? "shadow-[0_-4px_12px_rgba(0,0,0,0.1)]" : null,
              ),
        )}
        style={isTop ? { top: stickyTop } : { bottom: stickyBottom }}
        data-catalog-browse-strip
        data-catalog-browse-dock
        data-catalog-browse-chrome={chromePlacement}
      >
        <div className={cn(isTop && "relative bg-white")}>
          <Container variant="page" className="relative">
            <Stack
              direction="row"
              align="center"
              gap="md"
              height="lg"
              className="min-w-0"
              justify="between"
            >
              <Stack
                direction="row"
                align="center"
                gap="md"
                className="min-w-0 flex-1"
              >
                {brandIdentity?.logoUrl ? (
                  <Image
                    src={brandIdentity.logoUrl}
                    alt=""
                    fit="contain"
                    boxHeight="sm"
                    boxWidth="auto"
                    className="shrink-0"
                    reveal={false}
                  />
                ) : null}
                <Box
                  className="min-w-0 flex-1 overflow-hidden leading-none"
                  title={brandCaption ?? undefined}
                >
                  {hasTrail ? (
                    <Breadcrumbs items={trail} />
                  ) : title != null ? (
                    <Box
                      component="span"
                      className={cn(
                        breadcrumbsNavClassName,
                        "block min-w-0 max-w-full overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
                      )}
                    >
                      {title}
                    </Box>
                  ) : null}
                </Box>
              </Stack>

              <Stack
                direction="row"
                align="center"
                gap="none"
                className="min-w-0 shrink-0"
                data-catalog-browse-actions
              >
                {summary ? (
                  <Text
                    component="span"
                    className={cn(
                      "ml-2 mr-2 hidden tabular-nums sm:inline",
                      "font-heading text-[10px] font-bold uppercase tracking-[var(--tracking-wide-1)] opacity-70",
                    )}
                    mb="none"
                  >
                    {summary}
                  </Text>
                ) : null}

                {hasFilters ? (
                  <IconButton
                    type="button"
                    variant="ghost"
                    size="comfortable"
                    className={cn(
                      "relative overflow-visible",
                      (open || badge > 0) && "text-[var(--color-primary)]",
                    )}
                    aria-label={label}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen(!open)}
                    data-catalog-filters-badge={badge > 0 ? badge : undefined}
                  >
                    <FilterIcon size={DOCK_ICON_SIZE} />
                    {badge > 0 ? (
                      <span
                        className={cn(
                          "pointer-events-none absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center",
                          "bg-[var(--color-primary)] px-0.5 text-[10px] font-bold leading-none text-white",
                        )}
                        data-testid="catalog-filters-badge"
                      >
                        {badge}
                      </span>
                    ) : null}
                  </IconButton>
                ) : null}

                {hasSort ? (
                  <CatalogSortMenu
                    label={m.catalog.sortToggle}
                    value={sort!.value}
                    options={sort!.options}
                    onChange={sort!.onChange}
                    defaultValue={sort!.defaultValue}
                    menuPlacement={isTop ? "down" : "up"}
                  />
                ) : null}

                {hasView ? (
                  <CatalogViewMenu
                    label={m.catalog.viewToggle}
                    value={view!.value}
                    options={view!.options}
                    onChange={view!.onChange}
                    defaultValue={view!.defaultValue}
                    secondary={view!.secondary}
                    layoutSectionLabel={
                      view!.secondary
                        ? m.catalog.viewLayoutSection
                        : undefined
                    }
                    menuPlacement={isTop ? "down" : "up"}
                  />
                ) : null}
              </Stack>
            </Stack>

            {toolbar ? (
              <Box className="min-w-0 max-w-full pb-2">{toolbar}</Box>
            ) : null}

            {search ? (
              <Box
                className="min-w-0 max-w-full pb-2"
                data-catalog-browse-search
              >
                {search}
              </Box>
            ) : null}

            {hasFilters ? (
              <div
                id={panelId}
                role="region"
                aria-label={label}
                hidden={!open}
                className={cn(
                  open
                    ? cn(
                        "absolute right-0 z-[60] w-[min(18rem,calc(100vw-1.5rem))] max-w-full",
                        "border border-[var(--color-border)] bg-[var(--color-surface)] p-3",
                        isTop ? "top-full border-t-0" : "bottom-full border-b-0",
                        elevation ? "shadow-md" : null,
                      )
                    : "hidden",
                )}
                data-catalog-browse-filters
              >
                <Stack gap="md">
                  <Stack
                    direction="row"
                    align="center"
                    justify="between"
                    gap="sm"
                  >
                    <Text
                      component="span"
                      variant="caption"
                      className="text-[10px] font-bold uppercase tracking-wide"
                      mb="none"
                    >
                      {label}
                    </Text>
                    <IconButton
                      type="button"
                      variant="ghost"
                      size="comfortable"
                      aria-label={m.common.close}
                      onClick={() => setOpen(false)}
                    >
                      <CloseIcon size={DOCK_ICON_SIZE} />
                    </IconButton>
                  </Stack>
                  {filters}
                </Stack>
              </div>
            ) : null}
          </Container>
        </div>

        {isTop ? (
          <div
            aria-hidden
            className="pointer-events-none h-8 bg-gradient-to-b from-white to-transparent"
            data-catalog-browse-fade
          />
        ) : null}
      </div>
  ) : null;

  const contentPad =
    hasDockChrome && !isTop
      ? { paddingBottom: CATALOG_BROWSE_DOCK_OFFSET }
      : undefined;

  const paginationDock = hasPagination ? (
    <>
      <div
        ref={paginationEndRef}
        className="h-px w-full shrink-0"
        aria-hidden
        data-catalog-browse-pagination-end
      />
      {paginationPinned ? (
        <div
          aria-hidden
          className="w-full shrink-0"
          style={{ height: CATALOG_BROWSE_PAGINATION_OFFSET }}
          data-catalog-browse-pagination-spacer
        />
      ) : null}
      <div
        className={cn(
          "z-30 w-full",
          paginationPinned
            ? "fixed bottom-0 left-0 right-0"
            : "relative",
        )}
        data-catalog-browse-pagination
        data-catalog-browse-pagination-pinned={
          paginationPinned ? "true" : "false"
        }
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-full h-8 bg-gradient-to-t from-white to-transparent"
          data-catalog-browse-pagination-fade
        />
        <div className="bg-white/95 pb-3 pt-1.5 backdrop-blur-[2px]">
          <Container
            variant="page"
            className="flex min-h-12 items-center justify-center"
          >
            {pagination}
          </Container>
        </div>
      </div>
    </>
  ) : null;

  return (
    <div
      className={cn(className)}
      data-catalog-browse
      data-catalog-browse-placement={chromePlacement}
    >
      <div className="relative" data-catalog-browse-sticky-scope>
        {isTop ? chromeStrip : null}

        <Container data-catalog-browse-content>
          {title != null ? (
            <Heading
              level={1}
              appearance={titleAppearance}
              className="sr-only"
              mb="none"
              data-catalog-browse-header
            >
              {title}
            </Heading>
          ) : null}

          {children != null ? (
            <div style={contentPad}>{children}</div>
          ) : null}

          {paginationDock}
        </Container>

        {!isTop ? chromeStrip : null}
      </div>

      {fuseFooter ? (
        <div
          className="overflow-x-hidden bg-[var(--color-surface)]"
          data-catalog-browse-footer
        >
          {fusedFooter}
        </div>
      ) : null}
    </div>
  );
}
