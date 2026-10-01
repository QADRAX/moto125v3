"use client";

import * as React from "react";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { CatalogBrowseLayout } from "../../catalog/CatalogBrowseLayout/CatalogBrowseLayout.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";
import { MotoCatalogFilterBar } from "../../../molecules/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { filterMotos } from "../../../../../utils/catalog/filterMotos.js";
import { buildMotoFacetOptions } from "../../../../../utils/catalog/facets.js";
import { buildCatalogIconIndex } from "../../../../../utils/catalog/catalogIcons.js";
import {
  asMotoSort,
  autoFillGridPropsForView,
  countMotoFiltersBadge,
  motoCatalogHref,
  motoSortOptions,
  motoTypeViewOptions,
  normalizeCatalogView,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/index.js";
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
  popularityByMotoId,
  emptyMessage,
}: MotosByTypeViewProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const [internalQuery, setInternalQuery] = React.useState<MotoCatalogQuery>({
    includeActive: defaultActiveOnly,
    includeHistorical: !defaultActiveOnly,
    activeOnly: defaultActiveOnly,
  });

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(controlledOnChange) || !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = controlledOnChange ?? setInternalQuery;

  const patchQuery = React.useCallback(
    (patch: Partial<MotoCatalogQuery>) => {
      if (interactive) {
        setQuery({ ...query, ...patch });
        return;
      }
      if (pathname) {
        navigate(motoCatalogHref(pathname, query, patch));
      }
    },
    [interactive, setQuery, query, pathname, navigate],
  );

  const icons = React.useMemo(
    () =>
      iconCatalog
        ? buildCatalogIconIndex(iconCatalog)
        : buildCatalogIconIndex({
            companies: universe
              .map((x) => x.company)
              .filter(Boolean) as NonNullable<
              (typeof universe)[0]["company"]
            >[],
            motoTypes: universe
              .map((x) => x.motoType)
              .filter(Boolean) as NonNullable<
              (typeof universe)[0]["motoType"]
            >[],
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
    () =>
      interactive
        ? filterMotos(universe, query, { popularityByMotoId })
        : universe,
    [interactive, universe, query, popularityByMotoId],
  );

  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(query),
    [query],
  );

  const viewMode = normalizeCatalogView(query.view);
  const density = autoFillGridPropsForView(viewMode);
  const filterBarProps = {
    query,
    facets,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    showMarca: true as const,
    showTipo: false as const,
    embedded: true as const,
  };

  return (
    <CatalogBrowseLayout
      breadcrumbs={breadcrumbs}
      title={title}
      titleAppearance="brand"
      summary={formatMessage(m.catalog.resultCountActive, {
        count: facets.resultCount,
      })}
      filters={
        enableFilters ? (
          <MotoCatalogFilterBar
            {...filterBarProps}
            variant="facets"
            menuPlacement="bottom"
          />
        ) : undefined
      }
      filtersBadge={enableFilters ? countMotoFiltersBadge(query) : undefined}
      sort={
        <SortMenu
          label={m.catalog.sortToggle}
          value={asMotoSort(query.sort ?? "default")}
          options={motoSortOptions(m.catalog)}
          defaultValue="default"
          onChange={(value) => patchQuery({ sort: asMotoSort(value) })}
        />
      }
      view={
        <ViewMenu
          label={m.catalog.viewToggle}
          value={viewMode === "list" ? "grid-3" : viewMode}
          options={motoTypeViewOptions(m.catalog)}
          defaultValue="grid-3"
          onChange={(value) =>
            patchQuery({ view: normalizeCatalogView(value) })
          }
        />
      }
    >
      {visible.length === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {emptyMessage ?? m.catalog.emptyFiltered}
        </Text>
      ) : (
        <AutoFillGrid {...density} gap="lg">
          {visible.map((moto) => (
            <MotoMediaGridItem
              key={moto.documentId}
              moto={moto}
              hrefQuery={hrefQuery}
            />
          ))}
        </AutoFillGrid>
      )}
    </CatalogBrowseLayout>
  );
}
