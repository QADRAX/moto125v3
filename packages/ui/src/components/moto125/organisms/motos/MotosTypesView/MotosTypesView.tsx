"use client";

import * as React from "react";
import type { Moto } from "@moto125/domain-types";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { CatalogBrowseLayout } from "../../../../generic/molecules/layout/CatalogBrowseLayout/CatalogBrowseLayout.js";
import { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
import { TaxonomyNavFilterBar } from "../../../molecules/catalog/TaxonomyNavFilterBar/TaxonomyNavFilterBar.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import {
  buildTaxonomyNavFacets,
  clearTaxonomyNavQuery,
  countTaxonomyFiltersBadge,
  filterMotoTypes,
} from "../../../../../utils/catalog/index.js";
import {
  catalogHref,
  motoCatalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import type {
  MotoCatalogQuery,
  TaxonomyNavQuery,
} from "../../../../../utils/catalog/types.js";
import type { MotosTypesViewProps } from "./MotosTypesView.type.js";

function taxonomyAsMotoQuery(q: TaxonomyNavQuery): MotoCatalogQuery {
  return {
    q: q.q,
    includeActive: q.includeActive,
    includeHistorical: q.includeHistorical,
    activeOnly: q.includeActive !== false && q.includeHistorical !== true,
    marcas: q.marcas,
    powertrain: q.powertrain,
    engineType: q.engineType,
    normativa: q.normativa,
    view: q.view,
  };
}

/** `/motos/[class]` type picker view with catalog navigation filters. */
export function MotosTypesView({
  title,
  motoTypes,
  motos,
  counts,
  breadcrumbs,
  enableFilters = true,
  query: controlledQuery,
  pathname,
  onQueryChange: controlledOnChange,
  classSlug: classSlugProp,
}: MotosTypesViewProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const [internalQuery, setInternalQuery] = React.useState<TaxonomyNavQuery>(() =>
    clearTaxonomyNavQuery(),
  );

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(controlledOnChange) || !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = controlledOnChange ?? setInternalQuery;

  const patchQuery = React.useCallback(
    (patch: Partial<TaxonomyNavQuery>) => {
      const next = { ...query, ...patch };
      if (interactive) {
        setQuery(next);
        return;
      }
      if (pathname) {
        navigate(motoCatalogHref(pathname, taxonomyAsMotoQuery(next)));
      }
    },
    [interactive, setQuery, query, pathname, navigate],
  );

  const universe = (motos ?? []) as Moto[];
  const facets = React.useMemo(
    () => buildTaxonomyNavFacets(universe, query),
    [universe, query],
  );

  const visible = React.useMemo(() => {
    if (!enableFilters || universe.length === 0) {
      return motoTypes.map((t) => ({
        ...t,
        matchCount: counts?.[t.documentId] ?? 0,
      }));
    }
    return filterMotoTypes(motoTypes, universe, query);
  }, [enableFilters, universe, motoTypes, counts, query]);

  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(taxonomyAsMotoQuery(query)),
    [query],
  );

  const showFilters = enableFilters && universe.length > 0;
  const filterBarProps = {
    query,
    facets,
    optionCount: visible.length,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    embedded: true as const,
  };

  return (
    <CatalogBrowseLayout
      breadcrumbs={breadcrumbs}
      title={title}
      titleAppearance="brand"
      filters={
        showFilters ? (
          <TaxonomyNavFilterBar
            {...filterBarProps}
            variant="facets"
            menuPlacement="bottom"
          />
        ) : undefined
      }
      filtersBadge={showFilters ? countTaxonomyFiltersBadge(query) : undefined}
    >
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {m.catalog.emptyFiltered}
        </Text>
      ) : (
        <EntityGrid columns={2} columnsMd={3} gap="lg">
          {visible.map((type) => {
            const label = type.fullName ?? type.name ?? "Tipo";
            const classSlug =
              classSlugProp ?? slugify(type.motoClass?.name ?? "");
            const typeSlug = slugify(type.name ?? type.fullName ?? label);
            return (
              <TaxonomyCard
                key={type.documentId}
                variant="type"
                name={label}
                href={catalogHref(
                  `/motos/${classSlug}/${typeSlug}`,
                  hrefQuery,
                )}
                imageUrl={mediaUrl(type.image?.url) ?? undefined}
                count={type.matchCount || counts?.[type.documentId]}
              />
            );
          })}
        </EntityGrid>
      )}
    </CatalogBrowseLayout>
  );
}
