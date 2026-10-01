"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { GroupedList } from "../../../../generic/molecules/layout/GroupedList/GroupedList.js";
import { GroupedGrid } from "../../../../generic/molecules/layout/GroupedGrid/GroupedGrid.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import { MotoMediaListItem } from "../../../molecules/media/MotoMediaListItem/MotoMediaListItem.js";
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
 * Default: flat list. Optional `group="type"` sections by moto type (rail groups).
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

  const listItems = (items: Moto[]) =>
    items.map((moto) => (
      <MotoMediaListItem
        key={moto.documentId}
        moto={moto}
        hrefQuery={hrefQuery}
      />
    ));

  const gridItems = (items: Moto[]) =>
    items.map((moto) => (
      <MotoMediaGridItem
        key={moto.documentId}
        moto={moto}
        hrefQuery={hrefQuery}
      />
    ));

  const groupedSections = sections.map((section) => {
    const typeHref = catalogHref(section.href, hrefQuery);
    return {
      id: `tipo-${slugify(section.label)}`,
      label: section.label,
      count: section.items.length,
      href: typeHref,
      action: (
        <Anchor href={typeHref} typography="micro" tone="muted" underline="hover">
          {m.catalog.viewAllFiltered}
        </Anchor>
      ),
      children: listMode
        ? listItems(section.items)
        : gridItems(section.items),
    };
  });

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
        <Box mt={showChrome ? "md" : "none"} p={showChrome ? "sm" : undefined}>
          {listMode ? (
            <GroupedList groups={groupedSections} />
          ) : (
            <GroupedGrid groups={groupedSections} gridProps={density} />
          )}
        </Box>
      ) : (
        <Box mt={showChrome ? "md" : "none"} p={showChrome ? "sm" : undefined}>
          {listMode ? (
            <List gap="sm">{listItems(filtered)}</List>
          ) : (
            <Grid {...density} gap="md">
              {gridItems(filtered)}
            </Grid>
          )}
        </Box>
      )}
    </Stack>
  );
}
