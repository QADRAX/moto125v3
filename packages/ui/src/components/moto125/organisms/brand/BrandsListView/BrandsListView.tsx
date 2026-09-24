"use client";

import * as React from "react";
import type { Moto } from "@moto125/domain-types";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { BrandCatalogFilterBar } from "../../../molecules/catalog/BrandCatalogFilterBar/BrandCatalogFilterBar.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import {
  buildBrandFacetOptions,
  buildBrandListItems,
  filterBrandListItems,
} from "../../../../../utils/catalog/brandCatalog.js";
import { serializeBrandCatalogQuery } from "../../../../../utils/catalog/searchParams.js";
import type { BrandCatalogQuery } from "../../../../../utils/catalog/types.js";
import type { BrandsListViewProps } from "./BrandsListView.type.js";

const DEFAULT_QUERY: BrandCatalogQuery = {
  withActiveMotos: true,
  includeHistorical: false,
};

/** Brands index with compact catalog filters (active 125 models by default). */
export function BrandsListView({
  companies,
  motos,
  breadcrumbs,
  enableFilters = true,
  query: controlledQuery,
  onQueryChange,
  pathname,
}: BrandsListViewProps) {
  const m = useUiMessages();
  const [internalQuery, setInternalQuery] =
    React.useState<BrandCatalogQuery>(DEFAULT_QUERY);

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(onQueryChange) || !isControlled;
  const query = controlledQuery ?? internalQuery;
  const setQuery = onQueryChange ?? setInternalQuery;

  const universeMotos = (motos ?? []) as Moto[];
  const hasMotoUniverse = universeMotos.length > 0;
  const items = React.useMemo(
    () => buildBrandListItems(companies, universeMotos),
    [companies, universeMotos],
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
    if (!interactive) {
      return filterBrandListItems(items, query, universeMotos);
    }
    return filterBrandListItems(items, query, universeMotos);
  }, [enableFilters, hasMotoUniverse, interactive, items, query, universeMotos]);

  const hrefQuery = React.useMemo(
    () => serializeBrandCatalogQuery(query),
    [query],
  );

  return (
    <Container>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} appearance="brand" mb="lg">
        {m.brands.title}
      </Heading>
      {enableFilters && hasMotoUniverse ? (
        <BrandCatalogFilterBar
          query={query}
          facets={facets}
          onQueryChange={interactive ? setQuery : undefined}
          pathname={interactive ? undefined : pathname}
        />
      ) : null}
      {filtered.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {m.catalog.emptyFiltered}
        </Text>
      ) : (
        <EntityGrid columns={2} columnsMd={3} columnsLg={4} gap="md">
          {filtered.map((item) => (
            <CompanyMediaCard
              key={item.company.documentId}
              company={item.company}
              hrefQuery={hrefQuery}
              meta={formatMessage(m.catalog.brandModelsMeta, {
                active: item.activeCount,
                types: item.typeLabels.length,
                classes: item.classLabels.length,
              })}
              badgeLabel={
                item.activeCount > 0 ? m.catalog.inStores : m.catalog.historical
              }
            />
          ))}
        </EntityGrid>
      )}
    </Container>
  );
}
