"use client";



import * as React from "react";

import { Box } from "../../../atoms/layout/Box/Box.js";

import { Container } from "../../../atoms/layout/Container/Container.js";

import { Stack } from "../../../atoms/layout/Stack/Stack.js";

import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";

import { Heading } from "../../../atoms/typography/Heading/Heading.js";

import { Text } from "../../../atoms/typography/Text/Text.js";

import { Image } from "../../../atoms/media/Image/Image.js";

import { Badge } from "../../../atoms/feedback/Badge/Badge.js";

import { CardOverlay } from "../../../atoms/surfaces/CardOverlay/CardOverlay.js";

import { FilterIcon } from "../../../atoms/icons/FilterIcon.js";

import { CloseIcon } from "../../../atoms/icons/CloseIcon.js";

import { Breadcrumbs } from "../../navigation/Breadcrumbs/Breadcrumbs.js";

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

  sortLabel = "Sort",

  viewLabel = "View",

  viewLayoutSectionLabel = "Layout",

  closeFiltersLabel = "Close",

  breadcrumbAriaLabel = "Breadcrumb",

  fusedFooter = null,

  onClaimFooter,

  onReleaseFooter,

}: CatalogBrowseLayoutProps) {

  const claimFooter = onClaimFooter;

  const releaseFooter = onReleaseFooter;

  const isTop = chromePlacement === "top";

  const fuseFooter = !isTop && fusedFooter != null;

  const label = filtersLabel ?? "Filters";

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

    <Box

      ref={dockRef}

      shell={

        isTop

          ? "stickyChrome"

          : elevation

            ? "stickyDockElevated"

            : "stickyDock"

      }

      style={isTop ? { top: stickyTop } : { bottom: stickyBottom }}

      data-catalog-browse-strip

      data-catalog-browse-dock

      data-catalog-browse-chrome={chromePlacement}

    >

      <Box position="relative" bg={isTop ? "white" : undefined}>

        <Container variant="page">

          <Box position="relative">

            <Stack

              direction="row"

              align="center"

              gap="md"

              height="lg"

              minWidthZero

              justify="between"

            >

              <Stack

                direction="row"

                align="center"

                gap="md"

                minWidthZero

                grow

              >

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

              </Stack>



              <Stack

                direction="row"

                align="center"

                gap="none"

                minWidthZero

                shrink={0}

                data-catalog-browse-actions

              >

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

                  <IconButton

                    type="button"

                    variant="ghost"

                    size="comfortable"

                    active={open || badge > 0}

                    sx={{ overflow: "visible" }}

                    aria-label={label}

                    aria-expanded={open}

                    aria-controls={panelId}

                    onClick={() => setOpen(!open)}

                    data-catalog-filters-badge={badge > 0 ? badge : undefined}

                  >

                    <FilterIcon size={DOCK_ICON_SIZE} />

                    {badge > 0 ? (

                      <Badge

                        variant="filled"

                        color="primary"

                        position="absolute"

                        select="none"

                        display="inlineFlex"

                        sx={{ pointerEvents: "none" }}

                        style={{

                          top: -2,

                          right: -2,

                          minWidth: 16,

                          height: 16,

                          paddingInline: 2,

                        }}

                        data-testid="catalog-filters-badge"

                      >

                        <Stack

                          direction="row"

                          align="center"

                          justify="center"

                          width="full"

                          height="full"

                        >

                          <Text component="span" variant="micro" mb="none">

                            {badge}

                          </Text>

                        </Stack>

                      </Badge>

                    ) : null}

                  </IconButton>

                ) : null}



                {hasSort ? (

                  <CatalogSortMenu

                    label={sortLabel}

                    value={sort!.value}

                    options={sort!.options}

                    onChange={sort!.onChange}

                    defaultValue={sort!.defaultValue}

                    menuPlacement={isTop ? "down" : "up"}

                  />

                ) : null}



                {hasView ? (

                  <CatalogViewMenu

                    label={viewLabel}

                    value={view!.value}

                    options={view!.options}

                    onChange={view!.onChange}

                    defaultValue={view!.defaultValue}

                    secondary={view!.secondary}

                    layoutSectionLabel={

                      view!.secondary

                        ? viewLayoutSectionLabel

                        : undefined

                    }

                    menuPlacement={isTop ? "down" : "up"}

                  />

                ) : null}

              </Stack>

            </Stack>



            {toolbar ? (

              <Box minWidthZero maxWidth="full" pb="sm">

                {toolbar}

              </Box>

            ) : null}



            {search ? (

              <Box minWidthZero maxWidth="full" pb="sm" data-catalog-browse-search>

                {search}

              </Box>

            ) : null}



            {hasFilters ? (

              <Box

                id={panelId}

                role="region"

                aria-label={label}

                hidden={!open}

                position="absolute"

                maxWidth="full"

                width="filterPanel"

                border="default"

                bg="surface"

                p="sm"

                shadow={elevation ? "md" : "none"}

                top={isTop ? "full" : undefined}

                bottom={!isTop ? "full" : undefined}

                sx={{ right: "0" }}

                style={{

                  zIndex: 60,

                  ...(isTop ? { borderTopWidth: 0 } : { borderBottomWidth: 0 }),

                }}

                data-catalog-browse-filters

              >

                <Stack gap="md">

                  <Stack

                    direction="row"

                    align="center"

                    justify="between"

                    gap="sm"

                  >

                    <Text component="span" variant="micro" weight="bold" mb="none">

                      {label}

                    </Text>

                    <IconButton

                      type="button"

                      variant="ghost"

                      size="comfortable"

                      aria-label={closeFiltersLabel}

                      onClick={() => setOpen(false)}

                    >

                      <CloseIcon size={DOCK_ICON_SIZE} />

                    </IconButton>

                  </Stack>

                  {filters}

                </Stack>

              </Box>

            ) : null}

          </Box>

        </Container>

      </Box>



      {isTop ? (

        <Box

          aria-hidden

          pointerEvents="none"

          height="lg"

          position="relative"

          data-catalog-browse-fade

        >

          <CardOverlay gradient="linear-gradient(to bottom, white, transparent)" />

        </Box>

      ) : null}

    </Box>

  ) : null;



  const contentPad =

    hasDockChrome && !isTop

      ? { paddingBottom: CATALOG_BROWSE_DOCK_OFFSET }

      : undefined;



  const paginationDock = hasPagination ? (

    <>

      <Box

        ref={paginationEndRef}

        width="full"

        shrink={0}

        aria-hidden

        style={{ height: 1 }}

        data-catalog-browse-pagination-end

      />

      {paginationPinned ? (

        <Box

          aria-hidden

          width="full"

          shrink={0}

          style={{ height: CATALOG_BROWSE_PAGINATION_OFFSET }}

          data-catalog-browse-pagination-spacer

        />

      ) : null}

      <Box

        width="full"

        position={paginationPinned ? "fixed" : "relative"}

        style={

          paginationPinned

            ? { zIndex: 30, bottom: 0, left: 0, right: 0 }

            : { zIndex: 30 }

        }

        data-catalog-browse-pagination

        data-catalog-browse-pagination-pinned={

          paginationPinned ? "true" : "false"

        }

      >

        <Box

          aria-hidden

          pointerEvents="none"

          position="absolute"

          width="full"

          height="lg"

          style={{ bottom: "100%", left: 0, right: 0 }}

          data-catalog-browse-pagination-fade

        >

          <CardOverlay gradient="linear-gradient(to top, white, transparent)" />

        </Box>

        <Box

          style={{

            backgroundColor: "rgba(255, 255, 255, 0.95)",

            backdropFilter: "blur(2px)",

          }}

          pb="sm"

          pt="xs"

        >

          <Container variant="page">

            <Stack

              direction="row"

              align="center"

              justify="center"

              height="lg"

            >

              {pagination}

            </Stack>

          </Container>

        </Box>

      </Box>

    </>

  ) : null;



  return (

    <Box data-catalog-browse data-catalog-browse-placement={chromePlacement}>

      <Box position="relative" data-catalog-browse-sticky-scope>

        {isTop ? chromeStrip : null}



        <Container data-catalog-browse-content>

          {title != null ? (

            <Heading

              level={1}

              appearance={titleAppearance}

              visibility="srOnly"

              mb="none"

              data-catalog-browse-header

            >

              {title}

            </Heading>

          ) : null}



          {children != null ? (

            <Box style={contentPad}>{children}</Box>

          ) : null}



          {paginationDock}

        </Container>



        {!isTop ? chromeStrip : null}

      </Box>



      {fuseFooter ? (

        <Box overflow="hidden" bg="surface" data-catalog-browse-footer>

          {fusedFooter}

        </Box>

      ) : null}

    </Box>

  );

}

