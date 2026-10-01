"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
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
import { Select } from "../../../../generic/molecules/forms/Select/Select.js";
import { facetTriggerStart, mapFacetSelectOptions } from "../facetSelect.js";
import {
  FilterBarPanel,
  FilterField,
  FilterClearButton,
  MOTO125_FILTER_STICKY_TOP,
} from "../FilterBarChrome/FilterBarChrome.js";
import { MenuTrigger } from "../../../../generic/atoms/navigation/MenuTrigger/MenuTrigger.js";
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
    <FilterBarPanel
      {...(embedded
        ? { embedded: true as const }
        : { stickyTop: MOTO125_FILTER_STICKY_TOP })}
      aria-label={m.catalog.filtersAria}
    >
      {" "}
      <Stack gap="sm">
        <MenuTrigger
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
        </MenuTrigger>

        {facets.marcas.length > 0 ? (
          <FilterField label={m.catalog.facetMarca}>
            <Select
              label={m.catalog.facetMarca}
              options={mapFacetSelectOptions(facets.marcas, {
                showIcons: true,
                iconVariant: "plain",
              })}
              value={query.marcas}
              multiple
              searchable
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{
                openAria: m.catalog.openFacet,
                selectedCount: m.catalog.selectedCount,
                searchPlaceholder: m.catalog.facetSearchPlaceholder,
                searchEmpty: m.catalog.facetSearchEmpty,
              }}
              renderTriggerStart={() =>
                facetTriggerStart(facets.marcas, query.marcas, {
                  showIcons: true,
                  iconVariant: "plain",
                })
              }
              onChange={(marcas) =>
                apply({
                  marcas: Array.isArray(marcas) ? marcas : undefined,
                })
              }
            />
          </FilterField>
        ) : null}
        {facets.powertrain.length > 0 ? (
          <FilterField label={m.catalog.facetEngine}>
            <Select
              label={m.catalog.facetEngine}
              options={mapFacetSelectOptions(facets.powertrain, {
                powertrainIcons: true,
              })}
              value={powertrain}
              multiple
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{
                openAria: m.catalog.openFacet,
                selectedCount: m.catalog.selectedCount,
              }}
              renderTriggerStart={() =>
                facetTriggerStart(facets.powertrain, powertrain, {
                  powertrainIcons: true,
                })
              }
              onChange={(vals) =>
                apply({
                  powertrain: Array.isArray(vals) ? vals : undefined,
                  normativa: undefined,
                  engineType: undefined,
                })
              }
            />
          </FilterField>
        ) : null}

        {hasActiveTaxonomyNavFilters(query) ? (
          <FilterClearButton type="button" onClick={navigateClear}>
            {m.catalog.clearFilters}
          </FilterClearButton>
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
    </FilterBarPanel>
  );
}
