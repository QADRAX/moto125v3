"use client";

import * as React from "react";
import { useUi, useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  TaxonomyNavFacetOptions,
  TaxonomyNavQuery,
} from "../../../../../utils/catalog/types.js";
import {
  clearTaxonomyNavQuery,
  hasActiveTaxonomyNavFilters,
} from "../../../../../utils/catalog/taxonomyNav.js";
import { resolveQueryPowertrain } from "../../../../../utils/catalog/filterMotos.js";
import { motoCatalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";
import { IconFacetMenu } from "../IconFacetMenu/IconFacetMenu.js";
import { CatalogFilterShell } from "../../../../generic/molecules/forms/CatalogFilterShell/CatalogFilterShell.js";
import { CatalogFilterClear } from "../../../../generic/molecules/forms/CatalogFilterClear/CatalogFilterClear.js";
import { CatalogFilterField } from "../../../../generic/molecules/forms/CatalogFilterField/CatalogFilterField.js";
import { CatalogFilterToggle } from "../../../../generic/molecules/forms/CatalogFilterToggle/CatalogFilterToggle.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";

/** @deprecated `search` treated as facets (no text filter). */
export type TaxonomyNavFilterBarVariant = "full" | "search" | "facets";

export type TaxonomyNavFilterBarProps = {
  query: TaxonomyNavQuery;
  facets: TaxonomyNavFacetOptions;
  optionCount: number;
  onQueryChange?: (query: TaxonomyNavQuery) => void;
  pathname?: string;
  embedded?: boolean;
  variant?: TaxonomyNavFilterBarVariant;
  /** Dropdown opens above (`top`) or below (`bottom`, default). */
  menuPlacement?: "top" | "bottom";
};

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

/** Compact taxonomy nav facets (no free-text search). */
export function TaxonomyNavFilterBar({
  query,
  facets,
  optionCount,
  onQueryChange,
  pathname = "",
  embedded = false,
  variant = "full",
  menuPlacement = "bottom",
}: TaxonomyNavFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const includeHistorical = query.includeHistorical === true;
  const histOn = includeHistorical;
  const powertrain = resolveQueryPowertrain(query) ?? [];

  const apply = (patch: Partial<TaxonomyNavQuery>) => {
    const next = { ...query, ...patch };
    if (interactive) {
      onQueryChange?.(next);
      return;
    }
    if (pathname) {
      navigate(motoCatalogHref(pathname, taxonomyAsMotoQuery(next)));
    }
  };

  const navigateClear = () => {
    if (interactive) {
      onQueryChange?.(clearTaxonomyNavQuery());
      return;
    }
    if (pathname) {
      navigate(
        motoCatalogHref(pathname, taxonomyAsMotoQuery(clearTaxonomyNavQuery())),
      );
    }
  };

  return (
    <CatalogFilterShell embedded={embedded} aria-label={m.catalog.filtersAria}>
      <Stack gap="sm">
        <CatalogFilterToggle
          active={histOn}
          title={m.catalog.showDiscontinued}
          aria-pressed={histOn}
          aria-label={m.catalog.showDiscontinued}
          onClick={() =>
            apply({
              includeActive: true,
              includeHistorical: !histOn,
            })
          }
        >
          {m.catalog.showDiscontinued}
        </CatalogFilterToggle>

        {facets.marcas.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetMarca}>
            <IconFacetMenu
              label={m.catalog.facetMarca}
              options={facets.marcas}
              selected={query.marcas}
              placement={menuPlacement}
              searchable
              fullWidth
              showIcons
              iconVariant="plain"
              onChange={(marcas) => apply({ marcas })}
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
                apply({
                  powertrain: vals,
                  normativa: undefined,
                  engineType: undefined,
                })
              }
            />
          </CatalogFilterField>
        ) : null}

        {hasActiveTaxonomyNavFilters(query) ? (
          <CatalogFilterClear type="button" onClick={navigateClear}>
            {m.catalog.clearFilters}
          </CatalogFilterClear>
        ) : null}

        {variant === "full" && !embedded ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {formatMessage(m.catalog.resultCountTaxonomy, {
              count: optionCount,
              motos: facets.resultCount,
            })}
          </Text>
        ) : null}
      </Stack>
    </CatalogFilterShell>
  );
}

