"use client";

import * as React from "react";
import type { Moto } from "@moto125/domain-types";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
import { TaxonomyNavFilterBar } from "../../../molecules/catalog/TaxonomyNavFilterBar/TaxonomyNavFilterBar.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import {
  buildTaxonomyNavFacets,
  clearTaxonomyNavQuery,
  filterMotoTypes,
} from "../../../../../utils/catalog/taxonomyNav.js";
import {
  catalogHref,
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
  const [internalQuery, setInternalQuery] = React.useState<TaxonomyNavQuery>(() =>
    clearTaxonomyNavQuery(),
  );

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(controlledOnChange) || !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = controlledOnChange ?? setInternalQuery;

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

  return (
    <Container>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} appearance="brand" mb="md">
        {title}
      </Heading>
      {enableFilters && universe.length > 0 ? (
        <TaxonomyNavFilterBar
          query={query}
          facets={facets}
          optionCount={visible.length}
          onQueryChange={interactive ? setQuery : undefined}
          pathname={interactive ? undefined : pathname}
        />
      ) : null}
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {m.catalog.emptyFiltered}
        </Text>
      ) : (
        <EntityGrid columns={2} columnsMd={3} gap="lg">
          {visible.map((type) => {
            const label = type.fullName ?? type.name ?? "Tipo";
            const classSlug =
              classSlugProp ??
              slugify(type.motoClass?.name ?? "");
            const typeSlug = slugify(type.name ?? type.fullName ?? label);
            return (
              <TaxonomyCard
                key={type.documentId}
                variant="type"
                name={label}
                href={catalogHref(`/motos/${classSlug}/${typeSlug}`, hrefQuery)}
                imageUrl={mediaUrl(type.image?.url) ?? undefined}
                count={type.matchCount || counts?.[type.documentId]}
              />
            );
          })}
        </EntityGrid>
      )}
    </Container>
  );
}
