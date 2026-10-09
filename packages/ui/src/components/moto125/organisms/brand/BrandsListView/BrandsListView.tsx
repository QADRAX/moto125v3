"use client";

import * as React from "react";
import type { Moto } from "@moto125/domain-types";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { BrowsePaginationSummary } from "../../../molecules/catalog/BrowsePaginationSummary/BrowsePaginationSummary.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { CompanyMediaListItem } from "../../../molecules/media/CompanyMediaListItem/CompanyMediaListItem.js";
import { BrandCatalogFilterBar } from "../../../organisms/catalog/BrandCatalogFilterBar/BrandCatalogFilterBar.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useBrowseQueryState } from "../../../../../hooks/useBrowseQueryState.js";
import { formatMessage } from "../../../../../messages/merge.js";
import {
  asBrandSort,
  gridPropsForView,
  brandCatalogHref,
  brandIndexViewOptions,
  brandSortOptions,
  buildBrandFacetOptions,
  buildBrandListItems,
  countBrandFiltersBadge,
  filterBrandListItems,
  isListView,
  normalizeCatalogView,
  serializeBrandCatalogQuery,
} from "../../../../../utils/catalog/index.js";
import type { BrandCatalogQuery } from "../../../../../utils/catalog/types.js";
import { pageSizeQueryRecord } from "../../../../generic/molecules/navigation/Pagination/Pagination.utils.js";
import type { BrandsListViewProps } from "./BrandsListView.type.js";
import {
  brandModelCountLabel,
  DEFAULT_BRAND_CATALOG_QUERY,
} from "./BrandsListView.utils.js";

/** Brands index with compact catalog filters. */
export function BrandsListView({
  companies,
  items: controlledItems,
  motos,
  articles,
  breadcrumbs,
  enableFilters = true,
  query: controlledQuery,
  facets: controlledFacets,
  onQueryChange,
  pathname,
  pagination,
}: BrandsListViewProps) {
  const m = useUiMessages();
  const { navigate, Link } = useUi();

  const { query, setQuery, patchQuery, interactive } =
    useBrowseQueryState<BrandCatalogQuery>({
      query: controlledQuery,
      onQueryChange,
      defaultQuery: { ...DEFAULT_BRAND_CATALOG_QUERY },
      buildHref: pathname
        ? (next) =>
            brandCatalogHref(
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

  const universeMotos = (motos ?? []) as Moto[];
  const hasMotoUniverse = universeMotos.length > 0;
  const hasControlledItems = Array.isArray(controlledItems);
  const items = React.useMemo(
    () =>
      hasControlledItems
        ? controlledItems!
        : buildBrandListItems(companies, universeMotos, articles),
    [hasControlledItems, controlledItems, companies, universeMotos, articles],
  );

  const facets = React.useMemo(
    () =>
      controlledFacets ??
      buildBrandFacetOptions(items, query, universeMotos),
    [controlledFacets, items, query, universeMotos],
  );

  const filtered = React.useMemo(() => {
    if (!enableFilters) return items;
    if (!interactive) return items;
    if (!hasMotoUniverse) {
      const q = (query.q ?? "").trim().toLowerCase();
      if (!q) return items;
      return items.filter((i) => i.company.name.toLowerCase().includes(q));
    }
    return filterBrandListItems(items, query, universeMotos);
  }, [
    enableFilters,
    interactive,
    hasMotoUniverse,
    items,
    query,
    universeMotos,
  ]);

  const hrefQuery = React.useMemo(
    () => serializeBrandCatalogQuery(query),
    [query],
  );

  const viewMode = normalizeCatalogView(query.view);
  const showFilters =
    enableFilters && (hasMotoUniverse || Boolean(controlledFacets));
  const filterBarProps = {
    query,
    facets,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    embedded: true as const,
  };

  const onPageSizeChange =
    pagination?.onPageSizeChange ??
    (pagination?.pageSize != null && pathname
      ? (size: number) => {
          navigate(
            brandCatalogHref(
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
      resultCountLabel={m.catalog.resultCountBrands}
      pagedSummaryLabel={m.catalog.pagedSummary}
      pageSize={pagination.pageSize}
      pageSizeOptions={pagination.pageSizeOptions}
      onPageSizeChange={onPageSizeChange}
      pageSizeLabel={m.pagination.pageSize}
      pageSizeValueLabel={m.pagination.pageSizeValue}
    />
  ) : (
    formatMessage(m.catalog.resultCountBrands, {
      count: facets.resultCount,
    })
  );

  return (
    <BrowseLayout
      breadcrumbs={breadcrumbs}
      title={m.brands.title}
      titleAppearance="brand"
      summary={summary}
      filters={
        showFilters ? (
          <BrandCatalogFilterBar
            {...filterBarProps}
            variant="facets"
            menuPlacement="bottom"
          />
        ) : undefined
      }
      filtersBadge={showFilters ? countBrandFiltersBadge(query) : undefined}
      sort={
        <SortMenu
          label={m.catalog.sortToggle}
          value={asBrandSort(query.sort ?? "default")}
          options={brandSortOptions(m.catalog)}
          defaultValue="default"
          onChange={(value) => patchQuery({ sort: asBrandSort(value) })}
        />
      }
      view={
        <ViewMenu
          label={m.catalog.viewToggle}
          value={viewMode}
          options={brandIndexViewOptions(m.catalog)}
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
      {filtered.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {m.catalog.emptyFiltered}
        </Text>
      ) : isListView(viewMode) ? (
        <List gap="sm">
          {filtered.map((item) => (
            <CompanyMediaListItem
              key={item.company.documentId}
              company={item.company}
              hrefQuery={hrefQuery}
              badgeLabel={brandModelCountLabel(
                query.includeHistorical ? item.totalCount : item.activeCount,
                m.motos.noModels,
                m.motos.modelCount,
                formatMessage,
              )}
            />
          ))}
        </List>
      ) : (
        <Grid {...gridPropsForView(viewMode)} gap="md">
          {filtered.map((item) => (
            <CompanyMediaCard
              key={item.company.documentId}
              company={item.company}
              hrefQuery={hrefQuery}
              badgeLabel={brandModelCountLabel(
                query.includeHistorical ? item.totalCount : item.activeCount,
                m.motos.noModels,
                m.motos.modelCount,
                formatMessage,
              )}
            />
          ))}
        </Grid>
      )}
    </BrowseLayout>
  );
}
