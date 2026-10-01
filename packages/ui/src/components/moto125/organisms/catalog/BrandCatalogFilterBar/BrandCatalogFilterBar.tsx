"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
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
import { Select } from "../../../../generic/molecules/forms/Select/Select.js";
import { facetTriggerStart, mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import { MOTO125_FILTER_STICKY_TOP } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.constants.js";
import { FilterField } from "../../../molecules/catalog/FilterField/FilterField.js";
import { FilterClearButton } from "../../../molecules/catalog/FilterClearButton/FilterClearButton.js";
import { MenuTrigger } from "../../../../generic/atoms/navigation/MenuTrigger/MenuTrigger.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";

/** @deprecated `search` treated as facets (no text filter). */
export type BrandCatalogFilterBarVariant = "full" | "search" | "facets";

export type BrandCatalogFilterBarProps = {
  query: BrandCatalogQuery;
  facets: BrandFacetOptions;
  onQueryChange?: (query: BrandCatalogQuery) => void;
  pathname?: string;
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
  embedded = false,
  variant = "full",
  menuPlacement = "bottom",
}: BrandCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const powertrain =
    query.powertrain ??
    legacyToPowertrain({ engineType: query.engineType }) ??
    [];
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
    <FilterBarPanel
      {...(embedded
        ? { embedded: true as const }
        : { stickyTop: MOTO125_FILTER_STICKY_TOP })}
      aria-label={m.catalog.filtersAria}
    >
      {" "}
      <Stack gap="sm">
        {facets.historicalOnlyCount > 0 || histOn ? (
          <MenuTrigger
            active={histOn}
            title={m.catalog.showDiscontinued}
            aria-pressed={histOn}
            aria-label={m.catalog.showDiscontinued}
            onClick={() =>
              apply({
                withActiveMotos: true,
                includeHistorical: !histOn,
              })
            }
          >
            {m.catalog.showDiscontinued}
          </MenuTrigger>
        ) : null}

        {facets.clases.length > 0 ? (
          <FilterField label={m.catalog.facetClase}>
            <Select
              label={m.catalog.facetClase}
              options={mapFacetSelectOptions(facets.clases, {
                showIcons: true,
                iconVariant: "plain",
              })}
              value={query.clases}
              multiple
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{
                openAria: m.catalog.openFacet,
                selectedCount: m.catalog.selectedCount,
              }}
              renderTriggerStart={() =>
                facetTriggerStart(facets.clases, query.clases, {
                  showIcons: true,
                  iconVariant: "plain",
                })
              }
              onChange={(clases) =>
                apply({
                  clases: Array.isArray(clases) ? clases : undefined,
                })
              }
            />
          </FilterField>
        ) : null}
        {facets.tipos.length > 0 ? (
          <FilterField label={m.catalog.facetTipo}>
            <Select
              label={m.catalog.facetTipo}
              options={mapFacetSelectOptions(facets.tipos, {
                showIcons: true,
                iconVariant: "plain",
              })}
              value={query.tipos}
              multiple
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{
                openAria: m.catalog.openFacet,
                selectedCount: m.catalog.selectedCount,
              }}
              renderTriggerStart={() =>
                facetTriggerStart(facets.tipos, query.tipos, {
                  showIcons: true,
                  iconVariant: "plain",
                })
              }
              onChange={(tipos) =>
                apply({
                  tipos: Array.isArray(tipos) ? tipos : undefined,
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
                  engineType: undefined,
                })
              }
            />
          </FilterField>
        ) : null}

        {hasActiveBrandFilters(query) ? (
          <FilterClearButton type="button" onClick={navigateClear}>
            {m.catalog.clearFilters}
          </FilterClearButton>
        ) : null}

        {variant === "full" && !embedded ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {formatMessage(m.catalog.resultCountBrands, {
              count: facets.resultCount,
            })}
          </Text>
        ) : null}
      </Stack>
    </FilterBarPanel>
  );
}
