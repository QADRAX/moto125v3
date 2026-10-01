"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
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
import { FilterMenu } from "../../../../generic/molecules/forms/FilterMenu/FilterMenu.js";
import { MenuSubmenu } from "../../../../generic/molecules/navigation/MenuSubmenu/MenuSubmenu.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mapFacetSelectOptions } from "../../../molecules/catalog/facetSelect.js";
import { FilterBarPanel } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.js";
import { MOTO125_FILTER_STICKY_TOP } from "../../../molecules/catalog/FilterBarPanel/FilterBarPanel.constants.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { VisuallyHidden } from "../../../../generic/atoms/typography/VisuallyHidden/VisuallyHidden.js";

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
  /** @deprecated Unused — submenu placement is owned by MenuSubmenu. */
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

/** Compact moto catalog facet controls as nested MenuSubmenu items. */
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
}: MotoCatalogFilterBarProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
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

  const facetLabels = {
    searchPlaceholder: m.catalog.facetSearchPlaceholder,
    searchEmpty: m.catalog.facetSearchEmpty,
    selectedCount: m.catalog.selectedCount,
    back: m.common.close,
  };

  const body = (
    <>
      {!interactive && pathname ? (
        <VisuallyHidden aria-hidden>
          <Form action={pathname} method="get">
            {Object.entries({ ...restHidden, ...extraParams }).map(([k, v]) =>
              v ? <input key={k} type="hidden" name={k} value={v} /> : null,
            )}
          </Form>
        </VisuallyHidden>
      ) : null}

      {facets.inactiveCount > 0 || avail.includeHistorical ? (
        <MenuOption
          selected={avail.includeHistorical}
          density="compact"
          onClick={() =>
            apply({
              includeActive: true,
              includeHistorical: !avail.includeHistorical,
            })
          }
        >
          <Text
            component="span"
            variant="meta"
            shrink={0}
            opacity={avail.includeHistorical ? "full" : "none"}
            aria-hidden
          >
            ✓
          </Text>
          <Text
            component="span"
            variant="label"
            weight="medium"
            truncate
            grow
            minWidthZero
            tone="inherit"
          >
            {m.catalog.showDiscontinued}
          </Text>
        </MenuOption>
      ) : null}

      {showMarca && facets.marcas.length > 0 ? (
        <MenuSubmenu
          id="marcas"
          label={m.catalog.facetMarca}
          options={mapFacetSelectOptions(facets.marcas, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.marcas}
          multiple
          searchable
          labels={facetLabels}
          onChange={(marcas) =>
            apply({
              marcas: Array.isArray(marcas) ? marcas : undefined,
            })
          }
        />
      ) : null}
      {showTipo && facets.tipos.length > 0 ? (
        <MenuSubmenu
          id="tipos"
          label={m.catalog.facetTipo}
          options={mapFacetSelectOptions(facets.tipos, {
            showIcons: true,
            iconVariant: "plain",
          })}
          value={query.tipos}
          multiple
          labels={facetLabels}
          onChange={(tipos) =>
            apply({
              tipos: Array.isArray(tipos) ? tipos : undefined,
            })
          }
        />
      ) : null}
      {facets.powertrain.length > 0 ? (
        <MenuSubmenu
          id="powertrain"
          label={m.catalog.facetEngine}
          options={mapFacetSelectOptions(facets.powertrain, {
            powertrainIcons: true,
          })}
          value={powertrain}
          multiple
          labels={facetLabels}
          onChange={(vals) =>
            apply({
              powertrain: Array.isArray(vals) ? vals : undefined,
              normativa: undefined,
              engineType: undefined,
            })
          }
        />
      ) : null}
      {facets.years.length > 0 ? (
        <MenuSubmenu
          id="year"
          label={m.catalog.facetYear}
          options={mapFacetSelectOptions(facets.years)}
          value={yearSelected[0]}
          labels={facetLabels}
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
      ) : null}
      {facets.prices.length > 0 ? (
        <MenuSubmenu
          id="price"
          label={m.catalog.facetPrice}
          options={mapFacetSelectOptions(facets.prices)}
          value={priceBucket}
          labels={facetLabels}
          onChange={(vals) => {
            const bucket = Array.isArray(vals) ? vals[0] : vals;
            apply(
              bucket
                ? priceBucketToRange(bucket)
                : { priceMin: undefined, priceMax: undefined },
            );
          }}
        />
      ) : null}

      {hasActiveMotoFilters(query) ? (
        <MenuOption density="compact" onClick={navigateClear}>
          <Text
            component="span"
            variant="label"
            weight="medium"
            truncate
            grow
            minWidthZero
            tone="inherit"
          >
            {m.catalog.clearFilters}
          </Text>
        </MenuOption>
      ) : null}

      {variant === "full" && !embedded ? (
        <Text
          component="div"
          variant="caption"
          opacity="muted"
          px="md"
          py="sm"
          mb="none"
          role="presentation"
        >
          {summary}
        </Text>
      ) : null}
    </>
  );

  if (embedded) {
    return (
      <FilterBarPanel embedded aria-label={m.catalog.filtersAria}>
        {body}
      </FilterBarPanel>
    );
  }

  return (
    <FilterBarPanel
      stickyTop={MOTO125_FILTER_STICKY_TOP}
      aria-label={m.catalog.filtersAria}
    >
      <FilterMenu label={m.catalog.filtersToggle}>{body}</FilterMenu>
    </FilterBarPanel>
  );
}
