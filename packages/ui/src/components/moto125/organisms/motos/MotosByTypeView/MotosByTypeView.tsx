"use client";

import * as React from "react";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";
import { MotoCatalogFilterBar } from "../../../molecules/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { filterMotos } from "../../../../../utils/catalog/filterMotos.js";
import { buildMotoFacetOptions } from "../../../../../utils/catalog/facets.js";
import { buildCatalogIconIndex } from "../../../../../utils/catalog/catalogIcons.js";
import { serializeMotoCatalogQuery } from "../../../../../utils/catalog/searchParams.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import type { MotosByTypeViewProps } from "./MotosByTypeView.type.js";

/**
 * `/motos/[class]/[type]` list.
 * - Default: interactive filters over `motos` (Storybook-friendly).
 * - Controlled URL mode: pass `query` + `facets` + `pathname` without `onQueryChange`
 *   and pre-filtered `motos`.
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
  iconCatalog,
  emptyMessage,
}: MotosByTypeViewProps) {
  const m = useUiMessages();
  const [internalQuery, setInternalQuery] = React.useState<MotoCatalogQuery>({
    includeActive: defaultActiveOnly,
    includeHistorical: !defaultActiveOnly,
    activeOnly: defaultActiveOnly,
  });

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(controlledOnChange) || !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = controlledOnChange ?? setInternalQuery;

  const icons = React.useMemo(
    () =>
      iconCatalog
        ? buildCatalogIconIndex(iconCatalog)
        : buildCatalogIconIndex({
            companies: universe
              .map((x) => x.company)
              .filter(Boolean) as NonNullable<(typeof universe)[0]["company"]>[],
            motoTypes: universe
              .map((x) => x.motoType)
              .filter(Boolean) as NonNullable<(typeof universe)[0]["motoType"]>[],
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
    () => (interactive ? filterMotos(universe, query) : universe),
    [interactive, universe, query],
  );

  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(query),
    [query],
  );

  return (
    <Container>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} appearance="brand" mb="md">
        {title}
      </Heading>
      {enableFilters ? (
        <MotoCatalogFilterBar
          query={query}
          facets={facets}
          onQueryChange={interactive ? setQuery : undefined}
          pathname={interactive ? undefined : pathname}
          showMarca
          showTipo={false}
        />
      ) : null}
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {emptyMessage ?? m.catalog.emptyFiltered}
        </Text>
      ) : (
        <EntityGrid columns={2} columnsMd={3} gap="lg">
          {visible.map((moto) => (
            <MotoMediaGridItem
              key={moto.documentId}
              moto={moto}
              hrefQuery={hrefQuery}
            />
          ))}
        </EntityGrid>
      )}
    </Container>
  );
}
