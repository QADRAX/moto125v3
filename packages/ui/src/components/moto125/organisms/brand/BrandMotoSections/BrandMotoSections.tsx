"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import { MotoMediaListItem } from "../../../molecules/media/MotoMediaListItem/MotoMediaListItem.js";
import { SectionTypeHeader } from "../../../molecules/brand/SectionTypeHeader/SectionTypeHeader.js";
import { MotoCatalogFilterBar } from "../../catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useBrowseQueryState } from "../../../../../hooks/useBrowseQueryState.js";
import { slugify } from "../../../../../utils/slugify.js";
import { filterMotos } from "../../../../../utils/catalog/filterMotos.js";
import { buildMotoFacetOptions } from "../../../../../utils/catalog/facets.js";
import { buildCatalogIconIndex } from "../../../../../utils/catalog/catalogIcons.js";
import {
  catalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import {
  gridPropsForView,
  isListView,
  normalizeCatalogView,
} from "../../../../../utils/catalog/viewOptions.js";
import type { Moto, MotoType } from "@moto125/domain-types";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import type { BrandMotoSectionsProps } from "./BrandMotoSections.type.js";
import {
  buildMotoTypeIndex,
  groupMotosByType,
} from "./BrandMotoSections.utils.js";

/**
 * Brand page moto list with catalog filters.
 * Default: flat list. Optional `group="type"` sections by moto type.
 */
export function BrandMotoSections({
  motos,
  motoTypes,
  title = "Modelos",
  defaultActiveOnly = true,
  enableFilters = true,
  embedded = false,
  viewMode: viewModeProp,
  groupByType: groupByTypeProp = false,
  pathname,
  query: controlledQuery,
  facets: controlledFacets,
  onQueryChange: controlledOnChange,
  popularityByMotoId,
}: BrandMotoSectionsProps) {
  const m = useUiMessages();
  const universe = React.useMemo(() => (motos ?? []).filter(Boolean), [motos]);
  const typeIndex = React.useMemo(
    () => buildMotoTypeIndex(motoTypes),
    [motoTypes],
  );

  const { query, setQuery, interactive } = useBrowseQueryState<MotoCatalogQuery>(
    {
      query: controlledQuery,
      onQueryChange: controlledOnChange,
      defaultQuery: {
        includeActive: defaultActiveOnly,
        includeHistorical: !defaultActiveOnly,
        activeOnly: defaultActiveOnly,
      },
    },
  );

  const facets = React.useMemo(() => {
    if (controlledFacets) return controlledFacets;
    const icons = buildCatalogIconIndex({
      companies: universe.map((x) => x.company).filter(Boolean) as NonNullable<
        Moto["company"]
      >[],
      motoTypes: [
        ...(motoTypes ?? []),
        ...universe.map((x) => x.motoType).filter(Boolean),
      ] as MotoType[],
      motoClasses: universe
        .map((x) => x.motoType?.motoClass)
        .filter(Boolean) as NonNullable<MotoType["motoClass"]>[],
    });
    return buildMotoFacetOptions(universe, query, icons);
  }, [controlledFacets, universe, query, motoTypes]);

  const filtered = React.useMemo(() => {
    return filterMotos(universe, query, { popularityByMotoId });
  }, [universe, query, popularityByMotoId]);

  const viewMode = normalizeCatalogView(viewModeProp ?? query.view);
  const grouped = groupByTypeProp || query.group === "type";
  const listMode = isListView(viewMode);
  const density = gridPropsForView(viewMode);

  const sections = React.useMemo(
    () => (grouped ? groupMotosByType(filtered, typeIndex) : []),
    [grouped, filtered, typeIndex],
  );

  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(query),
    [query],
  );

  if (!universe.length) return null;

  const showChrome = !embedded;
  const showFilters = showChrome && enableFilters;

  const renderItems = (items: Moto[]) =>
    listMode ? (
      <List gap="sm">
        {items.map((moto) => (
          <MotoMediaListItem
            key={moto.documentId}
            moto={moto}
            hrefQuery={hrefQuery}
          />
        ))}
      </List>
    ) : (
      <Grid {...density} gap="md">
        {items.map((moto) => (
          <MotoMediaGridItem
            key={moto.documentId}
            moto={moto}
            hrefQuery={hrefQuery}
          />
        ))}
      </Grid>
    );

  return (
    <Stack gap="xl">
      {showChrome ? <SectionHeader>{title}</SectionHeader> : null}
      {showFilters ? (
        <MotoCatalogFilterBar
          query={query}
          facets={facets}
          onQueryChange={interactive ? setQuery : undefined}
          pathname={interactive ? undefined : pathname}
          showMarca={false}
          showTipo
        />
      ) : null}

      {filtered.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {m.catalog.emptyFiltered}
        </Text>
      ) : grouped ? (
        <Stack
          gap="xl"
          mt={showChrome ? "md" : "none"}
          p={showChrome ? "sm" : undefined}
        >
          {sections.map((section) => (
            <Section
              key={section.href}
              id={`tipo-${slugify(section.label)}`}
              mt="none"
              scrollMargin
            >
              <Box mb="xl">
                <SectionTypeHeader
                  icon={section.icon}
                  label={section.label}
                  count={section.items.length}
                  href={catalogHref(section.href, hrefQuery)}
                />
              </Box>
              {renderItems(section.items)}
            </Section>
          ))}
        </Stack>
      ) : (
        <Box mt={showChrome ? "md" : "none"} p={showChrome ? "sm" : undefined}>
          {renderItems(filtered)}
        </Box>
      )}
    </Stack>
  );
}
