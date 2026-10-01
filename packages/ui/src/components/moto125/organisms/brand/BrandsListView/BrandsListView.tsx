"use client";

import * as React from "react";
import type { Moto } from "@moto125/domain-types";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { CatalogBrowseLayout } from "../../catalog/CatalogBrowseLayout/CatalogBrowseLayout.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { CompanyMediaListItem } from "../../../molecules/media/CompanyMediaListItem/CompanyMediaListItem.js";
import { BrandCatalogFilterBar } from "../../../molecules/catalog/BrandCatalogFilterBar/BrandCatalogFilterBar.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import {
  asBrandSort,
  autoFillGridPropsForView,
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
import type { BrandsListViewProps } from "./BrandsListView.type.js";

const DEFAULT_QUERY: BrandCatalogQuery = {};

function brandModelCountLabel(
  count: number,
  noModels: string,
  modelCount: string,
): string {
  if (count === 0) return noModels;
  return formatMessage(modelCount, { count: String(count) });
}

/** Brands index with compact catalog filters. */
export function BrandsListView({
  companies,
  motos,
  articles,
  breadcrumbs,
  enableFilters = true,
  query: controlledQuery,
  onQueryChange,
  pathname,
}: BrandsListViewProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const [internalQuery, setInternalQuery] =
    React.useState<BrandCatalogQuery>(DEFAULT_QUERY);

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(onQueryChange) || !isControlled;
  const query = controlledQuery ?? internalQuery;
  const setQuery = onQueryChange ?? setInternalQuery;

  const patchQuery = React.useCallback(
    (patch: Partial<BrandCatalogQuery>) => {
      if (interactive) {
        setQuery({ ...query, ...patch });
        return;
      }
      if (pathname) {
        navigate(brandCatalogHref(pathname, query, patch));
      }
    },
    [interactive, setQuery, query, pathname, navigate],
  );

  const universeMotos = (motos ?? []) as Moto[];
  const hasMotoUniverse = universeMotos.length > 0;
  const items = React.useMemo(
    () => buildBrandListItems(companies, universeMotos, articles),
    [companies, universeMotos, articles],
  );

  const facets = React.useMemo(
    () => buildBrandFacetOptions(items, query, universeMotos),
    [items, query, universeMotos],
  );

  const filtered = React.useMemo(() => {
    if (!enableFilters) return items;
    if (!hasMotoUniverse) {
      const q = (query.q ?? "").trim().toLowerCase();
      if (!q) return items;
      return items.filter((i) => i.company.name.toLowerCase().includes(q));
    }
    return filterBrandListItems(items, query, universeMotos);
  }, [enableFilters, hasMotoUniverse, items, query, universeMotos]);

  const hrefQuery = React.useMemo(
    () => serializeBrandCatalogQuery(query),
    [query],
  );

  const viewMode = normalizeCatalogView(query.view);
  const showFilters = enableFilters && hasMotoUniverse;
  const filterBarProps = {
    query,
    facets,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    embedded: true as const,
  };

  return (
    <CatalogBrowseLayout
      breadcrumbs={breadcrumbs}
      title={m.brands.title}
      titleAppearance="brand"
      summary={formatMessage(m.catalog.resultCountBrands, {
        count: facets.resultCount,
      })}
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
              )}
            />
          ))}
        </List>
      ) : (
        <AutoFillGrid {...autoFillGridPropsForView(viewMode)} gap="md">
          {filtered.map((item) => (
            <CompanyMediaCard
              key={item.company.documentId}
              company={item.company}
              hrefQuery={hrefQuery}
              badgeLabel={brandModelCountLabel(
                query.includeHistorical ? item.totalCount : item.activeCount,
                m.motos.noModels,
                m.motos.modelCount,
              )}
            />
          ))}
        </AutoFillGrid>
      )}
    </CatalogBrowseLayout>
  );
}
