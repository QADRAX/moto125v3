"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";
import { MotoMediaListItem } from "../../media/MotoMediaListItem/MotoMediaListItem.js";
import { SectionTypeHeader } from "../SectionTypeHeader/SectionTypeHeader.js";
import { MotoCatalogFilterBar } from "../../catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import { filterMotos } from "../../../../../utils/catalog/filterMotos.js";
import { buildMotoFacetOptions } from "../../../../../utils/catalog/facets.js";
import { buildCatalogIconIndex } from "../../../../../utils/catalog/catalogIcons.js";
import {
  catalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import {
  autoFillGridPropsForView,
  isListView,
  normalizeCatalogView,
} from "../../../../../utils/catalog/viewOptions.js";
import type { Moto, MotoType } from "@moto125/domain-types";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import type { BrandMotoSectionsProps } from "./BrandMotoSections.type.js";

type SectionData = {
  label: string;
  icon?: string;
  href: string;
  items: Moto[];
};

function getTypeLabel(m: Moto): string {
  const mt = m.motoType ?? null;
  return (mt?.fullName ?? mt?.name ?? "Otros").trim();
}

function buildMotoTypeIndex(motoTypes?: MotoType[] | null) {
  const map = new Map<string, MotoType>();
  for (const t of motoTypes ?? []) {
    if (t?.documentId) map.set(t.documentId, t);
  }
  return map;
}

function groupByType(
  filtered: Moto[],
  typeIndex: Map<string, MotoType>,
): SectionData[] {
  const groupsMap = new Map<string, SectionData>();
  for (const m of filtered) {
    const typeId = m.motoType?.documentId ?? "__otros__";
    const label = getTypeLabel(m);
    const t = typeIndex.get(typeId);
    const cls = t?.motoClass?.name ?? m.motoType?.motoClass?.name;
    const tname =
      t?.name ?? t?.fullName ?? m.motoType?.name ?? m.motoType?.fullName;
    if (!cls || !tname) continue;

    const href = `/motos/${slugify(cls)}/${slugify(tname)}`;
    const iconUrl = t?.image?.url ?? m.motoType?.image?.url ?? undefined;
    const icon = iconUrl ? mediaUrl(iconUrl) ?? undefined : undefined;

    const existing = groupsMap.get(typeId);
    if (existing) {
      existing.items.push(m);
      if (!existing.icon && icon) existing.icon = icon;
    } else {
      groupsMap.set(typeId, { label, icon, href, items: [m] });
    }
  }

  return Array.from(groupsMap.values())
    .filter((s) => s.items.length > 0)
    .sort((a, b) =>
      a.label.localeCompare(b.label, "es", { sensitivity: "base" }),
    );
}

function MotoItems({
  items,
  viewMode,
  hrefQuery,
}: {
  items: Moto[];
  viewMode: ReturnType<typeof normalizeCatalogView>;
  hrefQuery: Record<string, string>;
}) {
  if (isListView(viewMode)) {
    return (
      <List gap="sm">
        {items.map((moto) => (
          <MotoMediaListItem
            key={moto.documentId}
            moto={moto}
            hrefQuery={hrefQuery}
          />
        ))}
      </List>
    );
  }
  const density = autoFillGridPropsForView(viewMode);
  return (
    <AutoFillGrid {...density} gap="md">
      {items.map((moto) => (
        <MotoMediaGridItem
          key={moto.documentId}
          moto={moto}
          hrefQuery={hrefQuery}
        />
      ))}
    </AutoFillGrid>
  );
}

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

  const [internalQuery, setInternalQuery] = React.useState<MotoCatalogQuery>({
    includeActive: defaultActiveOnly,
    includeHistorical: !defaultActiveOnly,
    activeOnly: defaultActiveOnly,
  });

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(controlledOnChange) || !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = controlledOnChange ?? setInternalQuery;

  const facets = React.useMemo(() => {
    if (controlledFacets) return controlledFacets;
    const icons = buildCatalogIconIndex({
      companies: universe
        .map((x) => x.company)
        .filter(Boolean) as NonNullable<Moto["company"]>[],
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

  const sections = React.useMemo(
    () => (grouped ? groupByType(filtered, typeIndex) : []),
    [grouped, filtered, typeIndex],
  );

  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(query),
    [query],
  );

  if (!universe.length) return null;

  const showChrome = !embedded;
  const showFilters = showChrome && enableFilters;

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
              <MotoItems
                items={section.items}
                viewMode={viewMode}
                hrefQuery={hrefQuery}
              />
            </Section>
          ))}
        </Stack>
      ) : (
        <Box mt={showChrome ? "md" : "none"} p={showChrome ? "sm" : undefined}>
          <MotoItems
            items={filtered}
            viewMode={viewMode}
            hrefQuery={hrefQuery}
          />
        </Box>
      )}
    </Stack>
  );
}
