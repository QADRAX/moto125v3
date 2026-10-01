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
import { IconFacetMenu } from "../IconFacetMenu/IconFacetMenu.js";
import { CatalogFilterShell } from "../../../../generic/molecules/forms/CatalogFilterShell/CatalogFilterShell.js";
import { CatalogFilterClear } from "../../../../generic/molecules/forms/CatalogFilterClear/CatalogFilterClear.js";
import { CatalogFilterField } from "../../../../generic/molecules/forms/CatalogFilterField/CatalogFilterField.js";
import { CatalogFilterToggle } from "../../../../generic/molecules/forms/CatalogFilterToggle/CatalogFilterToggle.js";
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
    <CatalogFilterShell embedded={embedded} aria-label={m.catalog.filtersAria}>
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
        {(facets.inactiveCount > 0 || avail.includeHistorical) ? (
          interactive ? (
            <CatalogFilterToggle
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
            </CatalogFilterToggle>
          ) : (
            <CatalogFilterToggle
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
            </CatalogFilterToggle>
          )
        ) : null}

        {showMarca && facets.marcas.length > 0 ? (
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
        {showTipo && facets.tipos.length > 0 ? (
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
                apply({
                  powertrain: vals,
                  normativa: undefined,
                  engineType: undefined,
                })
              }
            />
          </CatalogFilterField>
        ) : null}
        {facets.years.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetYear}>
            <IconFacetMenu
              label={m.catalog.facetYear}
              options={facets.years}
              selected={yearSelected}
              single
              placement={menuPlacement}
              fullWidth
              onChange={(vals) => {
                const y = vals?.[0] ? Number(vals[0]) : undefined;
                apply(
                  y != null
                    ? { yearMin: y, yearMax: y }
                    : { yearMin: undefined, yearMax: undefined },
                );
              }}
            />
          </CatalogFilterField>
        ) : null}
        {facets.prices.length > 0 ? (
          <CatalogFilterField label={m.catalog.facetPrice}>
            <IconFacetMenu
              label={m.catalog.facetPrice}
              options={facets.prices}
              selected={priceBucket ? [priceBucket] : []}
              single
              placement={menuPlacement}
              fullWidth
              onChange={(vals) => {
                const bucket = vals?.[0];
                apply(
                  bucket
                    ? priceBucketToRange(bucket)
                    : { priceMin: undefined, priceMax: undefined },
                );
              }}
            />
          </CatalogFilterField>
        ) : null}

        {hasActiveMotoFilters(query) ? (
          <CatalogFilterClear type="button" onClick={navigateClear}>
            {m.catalog.clearFilters}
          </CatalogFilterClear>
        ) : null}

        {variant === "full" && !embedded ? (
          <Text component="p" variant="caption" opacity="muted" mb="none">
            {summary}
          </Text>
        ) : null}
      </Stack>
    </CatalogFilterShell>
  );
}
