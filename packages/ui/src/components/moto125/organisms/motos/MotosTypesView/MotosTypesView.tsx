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
import type { TaxonomyNavQuery } from "../../../../../utils/catalog/types.js";
import type { MotosTypesViewProps } from "./MotosTypesView.type.js";

/** `/motos/[class]` type picker view with catalog navigation filters. */
export function MotosTypesView({
  title,
  motoTypes,
  motos,
  counts,
  breadcrumbs,
  enableFilters = true,
}: MotosTypesViewProps) {
  const m = useUiMessages();
  const [query, setQuery] = React.useState<TaxonomyNavQuery>(() =>
    clearTaxonomyNavQuery(),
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
          onQueryChange={setQuery}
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
            const classSlug = slugify(type.motoClass?.name ?? title);
            const typeSlug = slugify(type.name ?? type.fullName ?? label);
            return (
              <TaxonomyCard
                key={type.documentId}
                variant="type"
                name={label}
                href={`/motos/${classSlug}/${typeSlug}`}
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
