"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import type {
  MotoCatalogQuery,
  MotoFacetOptions,
} from "../../../../../utils/catalog/types.js";
import {
  clearMotoCatalogQuery,
  hasActiveMotoFilters,
  motoCatalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import {
  priceBucketToRange,
  priceRangeToBucket,
} from "../../../../../utils/catalog/facets.js";
import { resolveQueryAvailability } from "../../../../../utils/catalog/resolveAvailability.js";
import { resolveQueryPowertrain } from "../../../../../utils/catalog/filterMotos.js";
import { Select } from "../../../../generic/molecules/forms/Select/Select.js";
import { facetTriggerStart, mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import { MOTO125_FILTER_STICKY_TOP } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.constants.js";
import { FilterField } from "../../../molecules/catalog/FilterField/FilterField.js";
import { FilterClearButton } from "../../../molecules/catalog/FilterClearButton/FilterClearButton.js";
import { MenuTrigger } from "../../../../generic/atoms/navigation/MenuTrigger/MenuTrigger.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { VisuallyHidden } from "../../../../generic/atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";

/** @deprecated `search` is treated as `facets` (no text filter). */
export type MotoCatalogFilterBarVariant = "full" | "search" | "facets";

export type MotoCatalogFilterBarProps = {
  query: MotoCatalogQuery;
  facets: MotoFacetOptions;
  showMarca?: boolean;
  showTipo?: boolean;
  onQueryChange?: (query: MotoCatalogQuery) => void;
  pathname?: string;
  extraParams?: Record<string, string | undefined>;
  embedded?: boolean;
  /** Facet menus + active chips. `search` is ignored (no text input). */
  variant?: MotoCatalogFilterBarVariant;
  /** Dropdown opens above (`top`) or below (`bottom`, default). */
  menuPlacement?: "top" | "bottom";
};

function patchQuery(
  query: MotoCatalogQuery,
  patch: Partial<MotoCatalogQuery>,
): MotoCatalogQuery {
  const next = { ...query, ...patch };
  const avail = resolveQueryAvailability(next);
  next.activeOnly = avail.includeActive && !avail.includeHistorical;
  return next;
}

/** Compact moto catalog facet controls (no free-text search). */
export function MotoCatalogFilterBar({
  query,
  facets,
  showMarca = true,
  showTipo = false,
  onQueryChange,
  pathname = "",
  extraParams,
  embedded = false,
  variant = "full",
  menuPlacement = "bottom",
}: MotoCatalogFilterBarProps) {
  const m = useUiMessages();
  const { Link, navigate } = useUi();
  const interactive = Boolean(onQueryChange);
  const avail = resolveQueryAvailability(query);
  const powertrain = resolveQueryPowertrain(query) ?? [];

  const apply = (patch: Partial<MotoCatalogQuery>) => {
    if (interactive) {
      onQueryChange?.(patchQuery(query, patch));
      return;
    }
    if (pathname) {
      navigate(
        motoCatalogHref(
          pathname,
          patchQuery(query, patch),
          undefined,
          extraParams,
        ),
      );
    }
  };

  const navigateClear = () => {
    if (interactive) {
      onQueryChange?.(clearMotoCatalogQuery());
      return;
    }
    if (pathname) {
      navigate(
        motoCatalogHref(pathname, clearMotoCatalogQuery(), undefined, {
          ...extraParams,
        }),
      );
    }
  };

  const priceBucket = priceRangeToBucket(query.priceMin, query.priceMax);

  const summary = formatMessage(m.catalog.resultCountActive, {
    count: facets.resultCount,
  });

  const yearSelected =
    query.yearMin != null &&
    query.yearMax != null &&
    query.yearMin === query.yearMax
      ? [String(query.yearMin)]
      : query.yearMin != null
        ? [String(query.yearMin)]
        : [];

  const serialized = serializeMotoCatalogQuery(query);
  const { q: _q, ...restHidden } = serialized;

  return (
    <FilterBarPanel
      {...(embedded
        ? { embedded: true as const }
        : { stickyTop: MOTO125_FILTER_STICKY_TOP })}
      aria-label={m.catalog.filtersAria}
    >
      {" "}
      {!interactive && pathname ? (
        <VisuallyHidden aria-hidden>
          <Form action={pathname} method="get">
            {Object.entries({ ...restHidden, ...extraParams }).map(([k, v]) =>
              v ? <input key={k} type="hidden" name={k} value={v} /> : null,
            )}
          </Form>
        </VisuallyHidden>
      ) : null}
      <Stack gap="sm">
        {facets.inactiveCount > 0 || avail.includeHistorical ? (
          interactive ? (
            <MenuTrigger
              active={avail.includeHistorical}
              title={m.catalog.showDiscontinued}
              aria-pressed={avail.includeHistorical}
              aria-label={m.catalog.showDiscontinued}
              onClick={() =>
                apply({
                  includeActive: true,
                  includeHistorical: !avail.includeHistorical,
                })
              }
            >
              {m.catalog.showDiscontinued}
            </MenuTrigger>
          ) : (
            <MenuTrigger
              component={Link}
              href={motoCatalogHref(
                pathname,
                query,
                {
                  includeActive: true,
                  includeHistorical: !avail.includeHistorical,
                },
                extraParams,
              )}
              active={avail.includeHistorical}
              title={m.catalog.showDiscontinued}
              aria-label={m.catalog.showDiscontinued}
            >
              {m.catalog.showDiscontinued}
            </MenuTrigger>
          )
        ) : null}

        {showMarca && facets.marcas.length > 0 ? (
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
        {showTipo && facets.tipos.length > 0 ? (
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
                  normativa: undefined,
                  engineType: undefined,
                })
              }
            />
          </FilterField>
        ) : null}
        {facets.years.length > 0 ? (
          <FilterField label={m.catalog.facetYear}>
            <Select
              label={m.catalog.facetYear}
              options={mapFacetSelectOptions(facets.years)}
              value={yearSelected[0]}
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{ openAria: m.catalog.openFacet }}
              onChange={(vals) => {
                const raw = Array.isArray(vals) ? vals[0] : vals;
                const y = raw ? Number(raw) : undefined;
                apply(
                  y != null
                    ? { yearMin: y, yearMax: y }
                    : { yearMin: undefined, yearMax: undefined },
                );
              }}
            />
          </FilterField>
        ) : null}
        {facets.prices.length > 0 ? (
          <FilterField label={m.catalog.facetPrice}>
            <Select
              label={m.catalog.facetPrice}
              options={mapFacetSelectOptions(facets.prices)}
              value={priceBucket}
              fullWidth
              triggerLayout="full"
              placement={menuPlacement}
              labels={{ openAria: m.catalog.openFacet }}
              onChange={(vals) => {
                const bucket = Array.isArray(vals) ? vals[0] : vals;
                apply(
                  bucket
                    ? priceBucketToRange(bucket)
                    : { priceMin: undefined, priceMax: undefined },
                );
              }}
            />
          </FilterField>
        ) : null}

        {hasActiveMotoFilters(query) ? (
          <FilterClearButton type="button" onClick={navigateClear}>
            {m.catalog.clearFilters}
          </FilterClearButton>
        ) : null}

        {variant === "full" && !embedded ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {summary}
          </Text>
        ) : null}
      </Stack>
    </FilterBarPanel>
  );
}
