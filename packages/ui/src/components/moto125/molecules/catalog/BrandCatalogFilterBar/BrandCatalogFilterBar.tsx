"use client";

import * as React from "react";
import { useUi, useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  BrandCatalogQuery,
  BrandFacetOptions,
} from "../../../../../utils/catalog/types.js";
import {
  clearBrandCatalogQuery,
  hasActiveBrandFilters,
} from "../../../../../utils/catalog/brandCatalog.js";
import { legacyToPowertrain } from "../../../../../utils/catalog/powertrain.js";
import { brandCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import { IconFacetMenu } from "../../../../generic/molecules/forms/IconFacetMenu/IconFacetMenu.js";
import {
  CatalogFilterField,
  CatalogFilterShell,
  catalogFilterClearClass,
  catalogFilterToggleClass,
} from "../../../../generic/molecules/forms/CatalogFilterShell/CatalogFilterShell.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { cn } from "../../../../../utils/cn.js";

/** @deprecated `search` treated as facets (no text filter). */
export type BrandCatalogFilterBarVariant = "full" | "search" | "facets";

export type BrandCatalogFilterBarProps = {
  query: BrandCatalogQuery;
  facets: BrandFacetOptions;
  onQueryChange?: (query: BrandCatalogQuery) => void;
  pathname?: string;
  className?: string;
  embedded?: boolean;
  variant?: BrandCatalogFilterBarVariant;
  /** Dropdown opens above (`top`) or below (`bottom`, default). */
  menuPlacement?: "top" | "bottom";
};

function patch(
  query: BrandCatalogQuery,
  next: Partial<BrandCatalogQuery>,
): BrandCatalogQuery {
  return { ...query, ...next };
}

/** Compact brand catalog facet controls (no free-text search). */
export function BrandCatalogFilterBar({
  query,
  facets,
  onQueryChange,
  pathname = "",
  className,
  embedded = false,
  variant = "full",
  menuPlacement = "bottom",
}: BrandCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const powertrain =
    query.powertrain ?? legacyToPowertrain({ engineType: query.engineType }) ?? [];
  const histOn = query.includeHistorical === true;

  const apply = (next: Partial<BrandCatalogQuery>) => {
    const updated = patch(query, next);
    if (interactive) {
      onQueryChange?.(updated);
      return;
    }
    if (pathname) {
      navigate(brandCatalogHref(pathname, updated));
    }
  };

  const navigateClear = () => {
    if (interactive) {
      onQueryChange?.(clearBrandCatalogQuery());
      return;
    }
    if (pathname) {
      navigate(brandCatalogHref(pathname, clearBrandCatalogQuery()));
    }
  };

  return (
    <CatalogFilterShell
      className={className}
      embedded={embedded}
      aria-label={m.catalog.filtersAria}
    >
      <Stack gap="sm">
        {facets.historicalOnlyCount > 0 || histOn ? (
          <button
            type="button"
            title={m.catalog.showDiscontinued}
            aria-pressed={histOn}
            aria-label={m.catalog.showDiscontinued}
            onClick={() =>
              apply({
                withActiveMotos: true,
                includeHistorical: !histOn,
              })
            }
            className={cn(
              catalogFilterToggleClass(histOn),
              "w-full justify-center",
            )}
          >
            {m.catalog.showDiscontinued}
          </button>
        ) : null}

        {facets.clases.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetClase}>
            <IconFacetMenu
              label={m.catalog.facetClase}
              options={facets.clases}
              selected={query.clases}
              placement={menuPlacement}
              fullWidth
              showIcons
              iconVariant="plain"
              onChange={(clases) => apply({ clases })}
            />
          </CatalogFilterField>
        ) : null}
        {facets.tipos.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetTipo}>
            <IconFacetMenu
              label={m.catalog.facetTipo}
              options={facets.tipos}
              selected={query.tipos}
              placement={menuPlacement}
              fullWidth
              showIcons
              iconVariant="plain"
              onChange={(tipos) => apply({ tipos })}
            />
          </CatalogFilterField>
        ) : null}
        {facets.powertrain.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetEngine}>
            <IconFacetMenu
              label={m.catalog.facetEngine}
              options={facets.powertrain}
              selected={powertrain}
              powertrainIcons
              placement={menuPlacement}
              fullWidth
              onChange={(vals) =>
                apply({ powertrain: vals, engineType: undefined })
              }
            />
          </CatalogFilterField>
        ) : null}

        {hasActiveBrandFilters(query) ? (
          <button
            type="button"
            onClick={navigateClear}
            className={catalogFilterClearClass()}
          >
            {m.catalog.clearFilters}
          </button>
        ) : null}

        {variant === "full" && !embedded ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {formatMessage(m.catalog.resultCountBrands, {
              count: facets.resultCount,
            })}
          </Text>
        ) : null}
      </Stack>
    </CatalogFilterShell>
  );
}
