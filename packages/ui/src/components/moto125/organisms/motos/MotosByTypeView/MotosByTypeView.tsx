"use client";

import * as React from "react";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import { MotoMediaListItem } from "../../../molecules/media/MotoMediaListItem/MotoMediaListItem.js";
import { MotoCatalogFilterBar } from "../../../organisms/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.js";
import { BrowsePaginationSummary } from "../../../molecules/catalog/BrowsePaginationSummary/BrowsePaginationSummary.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useBrowseQueryState } from "../../../../../hooks/useBrowseQueryState.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { filterMotos } from "../../../../../utils/catalog/filterMotos.js";
import { buildMotoFacetOptions } from "../../../../../utils/catalog/facets.js";
import { buildCatalogIconIndex } from "../../../../../utils/catalog/catalogIcons.js";
import {
  asMotoSort,
  gridPropsForView,
  countMotoFiltersBadge,
  isListView,
  motoCatalogHref,
  motoSortOptions,
  motoTypeViewOptions,
  normalizeCatalogView,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/index.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import { pageSizeQueryRecord } from "../../../../generic/molecules/navigation/Pagination/Pagination.utils.js";
import type { MotosByTypeViewProps } from "./MotosByTypeView.type.js";

/**
 * `/motos/[class]/[type]` list.
 * - Default: interactive filters over `motos` (Storybook-friendly).
 * - Controlled URL mode: pass `query` + `facets` + `pathname` without `onQueryChange`
 *   and pre-filtered/paginated `motos`.
 */
export function MotosByTypeView({
  title,
  motos: universe,
  breadcrumbs,
  enableFilters = true,
  defaultActiveOnly = true,
  pathname,
  query: controlledQuery,
  facets: controlledFacets,
  onQueryChange: controlledOnChange,
  pagination,
  iconCatalog,
  popularityByMotoId,
  emptyMessage,
}: MotosByTypeViewProps) {
  const m = useUiMessages();
  const { navigate, Link } = useUi();

  const { query, setQuery, patchQuery, interactive } =
    useBrowseQueryState<MotoCatalogQuery>({
      query: controlledQuery,
      onQueryChange: controlledOnChange,
      defaultQuery: {
        includeActive: defaultActiveOnly,
        includeHistorical: !defaultActiveOnly,
        activeOnly: defaultActiveOnly,
      },
      buildHref: pathname
        ? (next) =>
            motoCatalogHref(
              pathname,
              next,
              undefined,
              pagination?.pageSize != null
                ? pageSizeQueryRecord(pagination.pageSize)
                : undefined,
            )
        : undefined,
      navigate,
    });

  const icons = React.useMemo(
    () =>
      iconCatalog
        ? buildCatalogIconIndex(iconCatalog)
        : buildCatalogIconIndex({
            companies: universe
              .map((x) => x.company)
              .filter(Boolean) as NonNullable<
              (typeof universe)[0]["company"]
            >[],
            motoTypes: universe
              .map((x) => x.motoType)
              .filter(Boolean) as NonNullable<
              (typeof universe)[0]["motoType"]
            >[],
            motoClasses: universe
              .map((x) => x.motoType?.motoClass)
              .filter(Boolean) as NonNullable<
              NonNullable<(typeof universe)[0]["motoType"]>["motoClass"]
            >[],
          }),
    [iconCatalog, universe],
  );

  const facets = React.useMemo(
    () => controlledFacets ?? buildMotoFacetOptions(universe, query, icons),
    [controlledFacets, universe, query, icons],
  );

  const visible = React.useMemo(
    () =>
      interactive
        ? filterMotos(universe, query, { popularityByMotoId })
        : universe,
    [interactive, universe, query, popularityByMotoId],
  );

  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(query),
    [query],
  );

  const viewMode = normalizeCatalogView(query.view);
  const density = gridPropsForView(viewMode);
  const listMode = isListView(viewMode);
  const filterBarProps = {
    query,
    facets,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    showMarca: true as const,
    showTipo: false as const,
    embedded: true as const,
  };

  const onPageSizeChange =
    pagination?.onPageSizeChange ??
    (pagination?.pageSize != null && pathname
      ? (size: number) => {
          navigate(
            motoCatalogHref(
              pathname,
              query,
              undefined,
              pageSizeQueryRecord(size),
            ),
          );
        }
      : undefined);

  const summary = pagination ? (
    <BrowsePaginationSummary
      page={pagination.page}
      totalPages={pagination.totalPages}
      count={facets.resultCount}
      resultCountLabel={m.catalog.resultCountActive}
      pagedSummaryLabel={m.catalog.pagedSummary}
      pageSize={pagination.pageSize}
      pageSizeOptions={pagination.pageSizeOptions}
      onPageSizeChange={onPageSizeChange}
      pageSizeLabel={m.pagination.pageSize}
      pageSizeValueLabel={m.pagination.pageSizeValue}
    />
  ) : (
    formatMessage(m.catalog.resultCountActive, {
      count: facets.resultCount,
    })
  );

  return (
    <BrowseLayout
      breadcrumbs={breadcrumbs}
      title={title}
      titleAppearance="brand"
      summary={summary}
      filters={
        enableFilters ? (
          <MotoCatalogFilterBar
            {...filterBarProps}
            variant="facets"
            menuPlacement="bottom"
          />
        ) : undefined
      }
      filtersBadge={enableFilters ? countMotoFiltersBadge(query) : undefined}
      sort={
        <SortMenu
          label={m.catalog.sortToggle}
          value={asMotoSort(query.sort ?? "default")}
          options={motoSortOptions(m.catalog)}
          defaultValue="default"
          onChange={(value) => patchQuery({ sort: asMotoSort(value) })}
        />
      }
      view={
        <ViewMenu
          label={m.catalog.viewToggle}
          value={viewMode}
          options={motoTypeViewOptions(m.catalog)}
          defaultValue="grid-3"
          onChange={(value) =>
            patchQuery({ view: normalizeCatalogView(value) })
          }
        />
      }
      pagination={
        pagination && !interactive && pagination.totalPages > 1 ? (
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            baseHref={pagination.baseHref}
            hrefSpec={pagination.hrefSpec}
            hrefForPage={pagination.hrefForPage}
            Link={Link}
            labels={m.pagination}
          />
        ) : undefined
      }
    >
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {emptyMessage ?? m.catalog.emptyFiltered}
        </Text>
      ) : listMode ? (
        <List gap="sm">
          {visible.map((moto) => (
            <MotoMediaListItem
              key={moto.documentId}
              moto={moto}
              hrefQuery={hrefQuery}
            />
          ))}
        </List>
      ) : (
        <Grid {...density} gap="lg">
          {visible.map((moto) => (
            <MotoMediaGridItem
              key={moto.documentId}
              moto={moto}
              hrefQuery={hrefQuery}
            />
          ))}
        </Grid>
      )}
    </BrowseLayout>
  );
}
